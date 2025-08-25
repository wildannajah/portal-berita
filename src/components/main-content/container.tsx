export default function Container({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className="layout-container">{children}</div>;
}
