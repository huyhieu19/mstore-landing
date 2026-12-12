export const PORTFOLIO_URL = 'https://huyhieu19.github.io/portfolio/';
export const GITHUB_PROFILE_URL = 'https://github.com/huyhieu19';

export const navLinks = [
  { href: '#tinh-nang', label: 'Tính năng' },
  { href: '#modules', label: 'Phân hệ' },
  { href: '#quy-trinh', label: 'Quy trình' },
  { href: '#vai-tro', label: 'Phân quyền' },
  { href: '#kien-truc', label: 'Hệ thống' },
  { href: '#faq', label: 'Hỏi đáp' },
];

export const heroStats = [
  { value: '8', label: 'Phân hệ nghiệp vụ đồng bộ', hint: 'Quản lý trọn gói' },
  { value: '5', label: 'Vai trò phân quyền rõ ràng', hint: 'Chủ chuỗi → Thu ngân' },
  { value: 'FIFO', label: 'Quản lý lô & thu hồi nợ', hint: 'Minh bạch, chính xác' },
  { value: '24/7', label: 'Theo dõi qua Telegram', hint: 'Cập nhật tức thì' },
];

export interface TourFeature {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  bullets: string[];
  metricLabel: string;
  metricValue: string;
}

export const tourFeatures: TourFeature[] = [
  {
    id: 'pos',
    tabLabel: 'Bán hàng POS',
    badge: 'Quầy thu ngân siêu tốc',
    title: 'Quét mã vạch, thanh toán VietQR & kiểm soát ca làm việc',
    description:
      'Giao diện POS được thiết kế tối ưu cho tiệm tạp hóa đông khách giờ cao điểm. Hỗ trợ mở/đóng ca rõ ràng, tạm giữ nhiều đơn cùng lúc và chốt tiền mặt/chuyển khoản không lệch một đồng.',
    image: 'images/pos-checkout.svg',
    imageAlt: 'Giao diện màn hình bán hàng POS MStore',
    bullets: [
      'Quét mã vạch trực tiếp bằng camera điện thoại hoặc máy quét cầm tay',
      'Thanh toán linh hoạt: Tiền mặt, VietQR động, ghi nợ hoặc thẻ quà tặng',
      'Tạm giữ đơn hàng đang chờ khách lấy thêm đồ rồi gọi lại tức thì',
      'Đối soát tiền đầu ca, doanh thu trong ca và chênh lệch khi bàn giao',
    ],
    metricLabel: 'Tốc độ lên đơn',
    metricValue: '< 5 giây / hóa đơn',
  },
  {
    id: 'inventory',
    tabLabel: 'Kho & Hạn dùng',
    badge: 'Chống thất thoát & hết date',
    title: 'Theo dõi tồn kho theo lô hàng, hạn sử dụng & lịch sử biến động',
    description:
      'Đặc thù của cửa hàng tạp hóa là rất nhiều mặt hàng có hạn sử dụng ngắn và đa đơn vị tính (thùng, lốc, chai, gói). MStore quản lý chặt chẽ từ lúc nhập kho đến từng lần xuất bán.',
    image: 'images/inventory-management.svg',
    imageAlt: 'Giao diện quản lý tồn kho và lô hàng MStore',
    bullets: [
      'Mã SKU tự động sinh chuẩn SPxxxxxx và bất biến để bảo toàn chứng từ',
      'Hỗ trợ 4 loại hàng hóa: Đơn giản, Biến thể, Combo và Dịch vụ',
      'Theo dõi lô nhập, cảnh báo hàng sắp hết hạn dùng và mức tồn tối thiểu',
      'Nhập mua từ nhà cung cấp, chuyển kho nội bộ và kiểm kê cân bằng kho',
    ],
    metricLabel: 'Kiểm soát hàng hóa',
    metricValue: 'Đa kho • Lô/Date',
  },
  {
    id: 'store',
    tabLabel: 'Đa cửa hàng',
    badge: 'Sẵn sàng mở rộng chuỗi',
    title: 'Khởi tạo cửa hàng, mở chi nhánh & phân công nhân sự dễ dàng',
    description:
      'Bắt đầu từ một tiệm tạp hóa nhỏ và sẵn sàng mở rộng lên nhiều chi nhánh mà không cần đổi hệ thống. Mọi chi nhánh có kho, quầy bán và phiên làm việc tách biệt rõ ràng.',
    image: 'images/store-onboarding.svg',
    imageAlt: 'Giao diện quản lý đa cửa hàng và chi nhánh MStore',
    bullets: [
      'Tạo cửa hàng mới và cấu hình chi nhánh trong vài bước onboarding trực quan',
      'Gửi lời mời tham gia cửa hàng và phê duyệt yêu cầu gia nhập của nhân viên',
      'Quản lý phiên làm việc (UserSession) theo đúng chi nhánh đang trực ca',
      'Báo cáo tập trung toàn chuỗi cho chủ cửa hàng trong một màn hình duy nhất',
    ],
    metricLabel: 'Mô hình hỗ trợ',
    metricValue: 'Multi-Store & Branch',
  },
  {
    id: 'debt',
    tabLabel: 'Khách hàng & Nợ',
    badge: 'Chăm sóc khách quen',
    title: 'Quản lý công nợ khách quen thông minh với cơ chế thu hồi FIFO',
    description:
      'Hiểu rõ thói quen "mua chịu cuối tháng trả" của tiệm tạp hóa Việt Nam. MStore theo dõi hạn mức tín dụng, tích điểm thành viên và tự động gạch nợ từ hóa đơn cũ nhất.',
    image: 'images/customer-debt.svg',
    imageAlt: 'Giao diện quản lý khách hàng và công nợ FIFO MStore',
    bullets: [
      'Lưu hồ sơ khách quen, phân hạng thành viên và tích điểm đổi ưu đãi',
      'Thiết lập hạn mức ghi nợ an toàn cho từng khách hàng tránh nợ xấu',
      'Tự động gạch nợ theo nguyên tắc FIFO (First In, First Out) minh bạch',
      'Theo dõi lịch sử trả nợ chi tiết và hỗ trợ thẻ quà tặng (GiftCard)',
    ],
    metricLabel: 'Cơ chế đối soát nợ',
    metricValue: 'Tự động FIFO',
  },
  {
    id: 'hrm',
    tabLabel: 'Nhân sự & Lương',
    badge: 'Tự động hóa vận hành',
    title: 'Chấm công, tăng ca OT và tính bảng lương hàng tháng tự động',
    description:
      'Không còn ngồi cộng sổ chấm công cuối tháng. MStore tích hợp sẵn phân hệ HRM giúp theo dõi ca làm, nghỉ phép, tăng ca và xuất phiếu lương (Payslip) minh bạch cho từng nhân viên.',
    image: 'images/hrm-attendance-payroll.svg',
    imageAlt: 'Giao diện chấm công và tính bảng lương MStore',
    bullets: [
      'Quản lý hồ sơ nhân sự, phòng ban, chức vụ và mức lương cơ bản',
      'Chấm công Check-in / Check-out theo ca làm việc và ghi nhận tăng ca (OT)',
      'Tự động tổng hợp bảng lương tháng theo ngày công thực tế',
      'Quy trình xét duyệt bảng lương rõ ràng và xuất phiếu lương chi tiết',
    ],
    metricLabel: 'Quy trình nhân sự',
    metricValue: 'Chấm công → Payslip',
  },
  {
    id: 'chatops',
    tabLabel: 'ChatOps Telegram',
    badge: 'Chủ quán đi vắng vẫn yên tâm',
    title: 'Điều hành cửa hàng ngay trên Telegram Bot & Zalo OA',
    description:
      'Dù đang đi nhập hàng hay không có mặt tại quầy, chủ cửa hàng vẫn nhận được báo cáo doanh thu tức thì, cảnh báo tồn kho thấp và danh sách công nợ ngay trong ứng dụng nhắn tin quen thuộc.',
    image: 'images/chatops-telegram.svg',
    imageAlt: 'Giao diện trợ lý ChatOps Telegram báo cáo cửa hàng MStore',
    bullets: [
      'Hỏi nhanh doanh thu trong ngày, số đơn hàng và tồn kho bằng lệnh bot',
      'Nhận thông báo tức thì khi hàng chạm ngưỡng tối thiểu hoặc sắp hết date',
      'Ghi nhận nhật ký lệnh (CommandLog) và phân quyền người dùng chat an toàn',
      'Sẵn sàng mở rộng đa kênh: Telegram, Zalo OA và Messenger',
    ],
    metricLabel: 'Kênh kết nối',
    metricValue: 'Telegram / Zalo / Messenger',
  },
];

export interface ModuleItem {
  code: string;
  name: string;
  summary: string;
  aggregates: string;
  accent: 'emerald' | 'blue' | 'cyan' | 'amber' | 'purple' | 'rose' | 'teal' | 'indigo';
  iconPath: string;
}

export const modules: ModuleItem[] = [
  {
    code: '01',
    name: 'Catalog',
    summary: 'Sản phẩm, danh mục, biến thể/combo, đơn vị tính, giá vốn/giá bán, nhà cung cấp, mua hàng & tồn kho theo lô.',
    aggregates: 'Product • Category • Warehouse • PurchaseOrder • StockTransfer',
    accent: 'emerald',
    iconPath: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4',
  },
  {
    code: '02',
    name: 'Sale & POS',
    summary: 'Bán hàng tại quầy, mở/đóng ca thu ngân, tạm giữ đơn, thanh toán VietQR, thẻ quà tặng, khách hàng & công nợ FIFO.',
    aggregates: 'Order • Customer • GiftCard • Shift',
    accent: 'blue',
    iconPath: 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z',
  },
  {
    code: '03',
    name: 'Store',
    summary: 'Quản trị đa cửa hàng và đa chi nhánh, lời mời nhân sự, yêu cầu gia nhập và theo dõi phiên làm việc.',
    aggregates: 'Store • Branch • UserProfile • UserSession • StoreInvitation',
    accent: 'teal',
    iconPath: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
  },
  {
    code: '04',
    name: 'Identity',
    summary: 'Đăng ký, đăng nhập bảo mật JWT/OIDC và cơ chế phân quyền chi tiết RBAC theo từng vai trò vận hành.',
    aggregates: 'UserEntity • RoleEntity • PermissionEntity',
    accent: 'purple',
    iconPath: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  },
  {
    code: '05',
    name: 'HRM',
    summary: 'Quản lý hồ sơ nhân viên, phòng ban, chức vụ, chấm công Check-in/out, tăng ca OT và tính bảng lương tự động.',
    aggregates: 'Employee • Department • Position • Payroll',
    accent: 'amber',
    iconPath: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
  },
  {
    code: '06',
    name: 'Document',
    summary: 'Thư viện lưu trữ hình ảnh sản phẩm, hóa đơn và tài liệu nội bộ tập trung, an toàn, dễ dàng tìm kiếm theo thư mục.',
    aggregates: 'Hình ảnh • Hóa đơn • Thư mục tài liệu',
    accent: 'cyan',
    iconPath: 'M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z',
  },
  {
    code: '07',
    name: 'ChatOps',
    summary: 'Tích hợp trợ lý báo cáo & điều hành từ xa qua Telegram Bot, Zalo OA và Messenger kèm log kiểm toán lệnh.',
    aggregates: 'ChatChannel • ChatUser • CommandLog',
    accent: 'rose',
    iconPath: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z',
  },
  {
    code: '08',
    name: 'SystemOrchestrator',
    summary: 'Điều phối các tác vụ tự động chạy nền định kỳ, đồng bộ dữ liệu và giám sát trạng thái ổn định của toàn hệ thống.',
    aggregates: 'Lịch chạy nền • Giám sát • Nhật ký hệ thống',
    accent: 'indigo',
    iconPath: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z',
  },
];

export const workflowSteps = [
  {
    step: '01',
    title: 'Khởi tạo cửa hàng & chi nhánh',
    description:
      'Đăng ký tài khoản, tạo cửa hàng đầu tiên, thiết lập kho mặc định và mời nhân sự theo đúng vai trò (Thu ngân, Thủ kho, Kế toán).',
  },
  {
    step: '02',
    title: 'Nhập hàng, SKU & Lô hạn dùng',
    description:
      'Tạo danh mục sản phẩm (đơn, biến thể, combo), tự sinh SKU bất biến SPxxxxxx, gắn barcode và cấu hình cảnh báo tồn tối thiểu / hạn sử dụng.',
  },
  {
    step: '03',
    title: 'Mở ca & bán hàng POS',
    description:
      'Thu ngân mở ca khai báo tiền đầu ca, quét mã vạch tính tiền nhanh bằng tiền mặt, VietQR động hoặc ghi nợ vào hồ sơ khách quen.',
  },
  {
    step: '04',
    title: 'Đồng bộ kho, nợ FIFO & Telegram',
    description:
      'Hệ thống tự động trừ tồn kho ngay khi thanh toán, cập nhật lịch sử giá/công nợ FIFO và gửi báo cáo tức thì về Telegram.',
  },
];

export const comparisonRows = [
  {
    aspect: 'Tính tiền giờ cao điểm',
    traditional: 'Cộng tay hoặc máy tính bỏ túi, dễ nhầm lẫn khi đông khách.',
    mstore: 'Quét mã vạch < 5 giây, tự động tính chiết khấu & tạo VietQR động.',
  },
  {
    aspect: 'Kiểm soát hàng cận date',
    traditional: 'Phải đi rà từng kệ bằng mắt, dễ bị hư hỏng tồn kho.',
    mstore: 'Theo dõi lô nhập & hạn dùng tự động, cảnh báo sớm trước khi hết hạn.',
  },
  {
    aspect: 'Quản lý khách mua chịu',
    traditional: 'Ghi sổ tay dễ thất lạc, khó đối chiếu hóa đơn cũ - mới.',
    mstore: 'Hạn mức tín dụng rõ ràng, tự động thu hồi & gạch nợ theo FIFO.',
  },
  {
    aspect: 'Chốt ca & chống thất thoát',
    traditional: 'Không biết tiền mặt bị lệch vào ca nào hay do nhân viên nào.',
    mstore: 'Quản lý ca làm việc chặt chẽ, ghi nhận tồn kho & tiền mặt từng ca.',
  },
  {
    aspect: 'Theo dõi khi đi vắng',
    traditional: 'Phải gọi điện hỏi nhân viên doanh thu và tình hình hàng hóa.',
    mstore: 'Báo cáo tức thì qua Telegram Bot / Zalo OA mọi lúc mọi nơi.',
  },
];

export const roles = [
  {
    title: 'SuperAdmin',
    subtitle: 'Chủ doanh nghiệp / Chủ chuỗi',
    level: 'Cấp quản trị cao nhất',
    accent: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    permissions: [
      'Toàn quyền cấu hình hệ thống & mở chi nhánh mới',
      'Phân quyền nhân sự cấp cao & quản lý vai trò',
      'Xem báo cáo hợp nhất & duyệt bảng lương tổng thể',
    ],
  },
  {
    title: 'Store Admin',
    subtitle: 'Quản lý chi nhánh',
    level: 'Cấp điều hành cửa hàng',
    accent: 'border-blue-500/40 bg-blue-500/10 text-blue-300',
    permissions: [
      'Phụ trách tồn kho, duyệt phiếu kiểm kê tại chi nhánh',
      'Kiểm soát chênh lệch tiền đầu/cuối ca của thu ngân',
      'Theo dõi doanh số & hiệu suất ca bán hàng',
    ],
  },
  {
    title: 'Thu Ngân',
    subtitle: 'Cashier / Sale',
    level: 'Vận hành quầy POS',
    accent: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300',
    permissions: [
      'Mở/đóng ca bán hàng, quét barcode & lập hóa đơn',
      'Tạm giữ đơn, áp dụng khuyến mãi & thu VietQR',
      'In hóa đơn & ghi nhận khách quen mua hàng',
    ],
  },
  {
    title: 'Thủ Kho',
    subtitle: 'Warehouse Staff',
    level: 'Vận hành kho hàng',
    accent: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
    permissions: [
      'Nhập hàng từ nhà cung cấp & kiểm đếm lô date',
      'Đóng gói điều chuyển kho giữa các chi nhánh',
      'Lập phiếu kiểm kê & điều chỉnh chênh lệch tồn',
    ],
  },
  {
    title: 'Kế Toán / HR',
    subtitle: 'Tài chính & Nhân sự',
    level: 'Đối soát & Bảng lương',
    accent: 'border-purple-500/40 bg-purple-500/10 text-purple-300',
    permissions: [
      'Theo dõi công nợ FIFO & đối soát chuyển khoản',
      'Quản lý chấm công Check-in/out & tăng ca OT',
      'Lập bảng lương tháng & xuất phiếu lương (Payslip)',
    ],
  },
];

export const architectureLayers = [
  {
    layer: 'Trải nghiệm bán hàng đa thiết bị',
    tech: 'Máy tính quầy POS • Máy tính bảng • Điện thoại di động',
    desc: 'Giao diện trực quan, thao tác nhanh gọn cho cả giờ cao điểm tại quầy lẫn lúc chủ cửa hàng kiểm tra số liệu từ xa.',
    color: 'border-sky-500/40 bg-sky-500/10',
  },
  {
    layer: 'Cổng kết nối & Bảo mật truy cập',
    tech: 'Xác thực an toàn • Phân quyền 5 vai trò • Kiểm soát phiên làm việc',
    desc: 'Mọi tài khoản và thiết bị đều được xác thực chặt chẽ, bảo vệ dữ liệu giá vốn, doanh thu và thông tin khách hàng.',
    color: 'border-indigo-500/40 bg-indigo-500/10',
  },
  {
    layer: 'Xử lý nghiệp vụ đồng bộ',
    tech: 'Kiểm tra dữ liệu tự động • Phản hồi tức thì • Theo dõi lịch sử thao tác',
    desc: 'Tự động rà soát mọi phiếu nhập, hóa đơn bán hàng và giao dịch thu nợ nhằm hạn chế tối đa sai sót do thao tác tay.',
    color: 'border-emerald-500/40 bg-emerald-500/10',
  },
  {
    layer: 'Quy tắc kinh doanh cốt lõi',
    tech: 'Tồn kho chuẩn xác • Công nợ FIFO • Bảo toàn chứng từ kế toán',
    desc: 'Các nguyên tắc bán hàng, giá vốn/giá bán và hạn mức công nợ luôn được thực thi nhất quán trên toàn chuỗi chi nhánh.',
    color: 'border-teal-500/40 bg-teal-500/10',
  },
  {
    layer: 'Lưu trữ & Thông báo tự động',
    tech: 'Dữ liệu tập trung • Sao lưu an toàn • Cảnh báo Telegram / Zalo theo thời gian thực',
    desc: 'Đảm bảo số liệu bán hàng, tồn kho và bảng lương luôn sẵn sàng 24/7, tự động gửi cảnh báo ngay khi có biến động.',
    color: 'border-amber-500/40 bg-amber-500/10',
  },
];

export const engineeringPrinciples = [
  'Vận hành mượt mà từ 1 tiệm tạp hóa nhỏ đến chuỗi nhiều chi nhánh',
  'Mỗi phân hệ độc lập, rõ ràng, dễ nâng cấp thêm tính năng mới',
  'Tự động kiểm tra sai sót ngay từ khâu nhập liệu và lên đơn',
  'Đồng bộ tức thì giữa quầy thu ngân, kho hàng và báo cáo quản lý',
  'Đảm bảo tính toàn vẹn tuyệt đối cho tồn kho, lô hàng và lịch sử giá',
  'Bảo vệ chứng từ với mã SKU và phân loại sản phẩm cố định',
];

export const faqs = [
  {
    q: 'MStore có phù hợp với cửa hàng tạp hóa nhỏ lẻ không?',
    a: 'Có. MStore được thiết kế để bắt đầu cực kỳ đơn giản với 1 cửa hàng, 1 kho và 1 quầy POS; khi doanh thu tăng và bạn muốn mở chi nhánh thứ 2, 3 thì hệ thống đã hỗ trợ sẵn đa cửa hàng mà không phải chuyển đổi dữ liệu.',
  },
  {
    q: 'Hệ thống có hỗ trợ quét mã vạch và hàng hóa theo thùng/lốc/lẻ không?',
    a: 'Có. MStore hỗ trợ quét mã vạch nhanh bằng camera hoặc máy quét USB/Bluetooth, đồng thời quản lý đơn vị tính cơ sở linh hoạt (thùng, lốc, chai, gói) và tự động sinh mã SKU chuẩn SPxxxxxx.',
  },
  {
    q: 'Làm sao MStore đảm bảo số liệu tồn kho và công nợ không bị sai lệch?',
    a: 'Mọi thao tác nhập kho, xuất bán và thu nợ đều được hệ thống kiểm tra tự động và cập nhật đồng thời trong cùng một lượt ghi nhận. Công nợ khách quen được gạch theo thứ tự FIFO từ hóa đơn cũ nhất nên hoàn toàn minh bạch.',
  },
  {
    q: 'Chủ cửa hàng không có mặt tại quầy có nắm được tình hình kinh doanh không?',
    a: 'Có. Thông qua trợ lý Telegram Bot và Zalo OA tích hợp sẵn, bạn có thể xem nhanh doanh thu trong ngày, kiểm tra tồn kho và nhận cảnh báo hàng sắp hết hạn hoặc tồn thấp ngay trên điện thoại.',
  },
];
