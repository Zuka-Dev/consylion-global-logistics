import Sidebar from "./Sidebar";

const AppLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex">
      <Sidebar />

      <main className="flex-1 p-8 bg-ivory/40 min-h-screen">
        {children}
      </main>
    </div>
  );
};

export default AppLayout;