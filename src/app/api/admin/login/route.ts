import { NextResponse } from 'next/server';
import { SignJWT } from 'jose';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma'; // Dùng chung connection để không cạn kiệt pool

// Thông thường secret nằm trong file .env, ở đây dùng fallback nếu thiếu
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_vietverify_okpay';
const SECRET_KEY = new TextEncoder().encode(JWT_SECRET);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body;

    // 1. Kiểm tra đầu vào
    if (!email || !password) {
      return NextResponse.json({ error: 'Vui lòng nhập Email và Mật khẩu' }, { status: 400 });
    }

    // 2. Tìm User trong Database, lấy kèm theo thông tin Phân quyền (Role)
    const user = await prisma.staffInfo.findUnique({
      where: { staff_email: email },
      include: {
        roles: {
          include: { role: true } // Lấy kèm bảng role bên trong bảng trung gian staff_role_mapping
        }
      }
    });

    if (!user) {
      return NextResponse.json({ error: 'Tài khoản không tồn tại' }, { status: 401 });
    }

    // 3. So sánh mật khẩu bằng bcrypt
    const isMatch = await bcrypt.compare(password, user.staff_pw);
    if (!isMatch) {
      return NextResponse.json({ error: 'Mật khẩu không chính xác' }, { status: 401 });
    }

    // 4. Bóc tách danh sách các quyền (Roles)
    // Map qua danh sách roles của user và lấy ra role_name. Ví dụ: ['SUPER_ADMIN', 'VOLUNTEER']
    const userRoles = user.roles.map(r => r.role.role_name);

    // Ở đây bạn có thể kiểm tra logic Role, ví dụ: 
    // Nếu không có quyền SUPER_ADMIN hoặc ADMIN thì không cho đăng nhập vào trang Admin
    // if (!userRoles.includes('SUPER_ADMIN')) {
    //   return NextResponse.json({ error: 'Bạn không có quyền truy cập trang quản trị' }, { status: 403 });
    // }

    // 5. Tạo JWT Token bảo mật bằng thư viện jose
    const token = await new SignJWT({ 
      id: user.id, 
      email: user.staff_email,
      roles: userRoles,    // <-- Đã nhúng Role vào Token để check phân quyền về sau!
      code: user.staff_code 
    })
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('24h') // Token tự động hết hạn sau 24 giờ
      .sign(SECRET_KEY);

    // 6. Trả về kết quả và Set HttpOnly Cookie
    const response = NextResponse.json({ 
      success: true, 
      message: 'Đăng nhập thành công',
      user: {
        id: user.id,
        email: user.staff_email,
        roles: userRoles,
        name: user.staff_name
      }
    }, { status: 200 });

    // Set Cookie bảo mật (không thể bị đánh cắp bởi mã độc JS trên trình duyệt)
    response.cookies.set({
      name: 'admin_token',
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 60 * 60 * 24, // 24 giờ
    });

    return response;

  } catch (error: any) {
    console.error('Login Error:', error);
    return NextResponse.json({ error: 'Đã có lỗi xảy ra trên máy chủ' }, { status: 500 });
  }
}
