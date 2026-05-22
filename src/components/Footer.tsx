import { useStore } from '../contexts/StoreContext';

export default function Footer() {
  const { storeInfo } = useStore();

  return (
    <footer className="w-full py-8 mt-auto border-t border-surface-container-high bg-surface-container-low/30">
      <div className="flex flex-col md:flex-row justify-between items-center px-4 md:px-8 gap-6 max-w-7xl mx-auto text-sm">
        <div className="flex flex-col gap-2 items-center md:items-start w-full md:w-auto text-center md:text-left">
           <span className="font-headline font-bold text-primary uppercase tracking-widest">{storeInfo.name}</span>
           <span className="font-label text-on-surface-variant flex flex-col gap-1 md:block">
             <span className="font-semibold block md:inline md:mr-4">📞 {storeInfo.phone}</span>
             <span className="block md:inline">📍 {storeInfo.address}</span>
           </span>
        </div>
        <div className="flex flex-col gap-4 items-center md:items-end w-full md:w-auto">
          <div className="flex gap-6 font-body text-xs uppercase tracking-widest">
            <a className="text-on-surface-variant hover:text-primary transition-colors opacity-80 hover:opacity-100" href="#">Chính sách bảo mật</a>
            <a className="text-on-surface-variant hover:text-primary transition-colors opacity-80 hover:opacity-100" href="#">Điều khoản dịch vụ</a>
            <a className="text-on-surface-variant hover:text-primary transition-colors opacity-80 hover:opacity-100" href="#">Hỗ trợ</a>
          </div>
          <span className="font-body text-xs uppercase tracking-widest text-on-surface-variant opacity-60">© 2026 {storeInfo.name}. Đã đăng ký bản quyền.</span>
        </div>
      </div>
    </footer>
  );
}
