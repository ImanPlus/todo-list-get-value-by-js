import Header from "./Header";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-dvh flex flex-col">
     <div className="container mx-auto flex flex-col p-2">
       <Header />
        <main className="bg-pink-200 rounded-md shadow-md p-3">{children}</main>
        {/* Footer */}
     </div>
    </div>
  );
};

export default Layout;
