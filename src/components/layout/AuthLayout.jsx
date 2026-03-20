const AuthLayout = ({ children, panelClassName = "max-w-[560px]" }) => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#e8f3ef] px-4 py-10">
      <div
        className={`w-full rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-10 ${panelClassName}`}
      >
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
