import Sidebar from "./Sidebar";

const AppLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="app-shell flex h-screen overflow-hidden">
      <Sidebar />

      <main className="flex-1 min-w-0 overflow-y-auto overflow-x-hidden p-8 bg-ivory/40">
        {children}
      </main>
    </div>
  );
};

export default AppLayout;