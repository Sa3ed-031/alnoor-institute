type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Container({
  children,
  className = "",
}: ContainerProps) {
  return (
    <div
      className={`lg:px-8 sm:px-6 w-full max-w-6xl px-4 mx-auto ${className}`}
    >
      {children}
    </div>
  );
}
