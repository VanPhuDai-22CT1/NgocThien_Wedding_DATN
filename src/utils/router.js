const originOnPort = (port) => {
    const origin = typeof window === "undefined" ? "http://localhost" : window.location.origin;
    const url = new URL(origin);
    url.port = port;
    return url.origin;
};

export const userOrigin = process.env.REACT_APP_USER_URL || originOnPort("3000");
export const adminOrigin = process.env.REACT_APP_ADMIN_URL || originOnPort("3001");

export const ROUTERS = {
    USER: {
        HOME: "/",
        PROFILE: "/giohang",
        PRODUCT: "/product/:id",
        PRODUCT_DETAIL: "/chitietsanpham/:id",
        LOGIN: "/login",
        //RESET: "/reset",
        FORGOT: "/quenmatkhau",
        RESET: "/datlaimatkhau",
        Register: "/dangky",
        ORDERS: "/giohang",
        ProductDetailPage: "/chitietsanpham",
        ProductsPage: "/sanpham",
        FreshVeggiesShop:"/gioithieu",
        CustomerInfo:"/trangthongtin",
        OrderPage: "/dathang",
        OrderDetail:"/donhang",
        Payment: "/thanhtoan",
        Notification:"/thongbao",


    },
    ADMIN:{
        ProductManagement:"/qlsanpham",
        OrderManagement:"/qldonhang",
        UserList:"/qlnguoidung",
        Dashboard: "/dashboard",
         WorkSchedule: "/lichlamviec",
         Activity: "/qlhoatdong",
         ChatManagement: "/qltinnhan",
         HomeImageManagement: "/qlhinhanh",
         Statistics: "/thong-ke",
            CoderProfile: "/admin/ho-so-nguoi-code",
            }
 };

