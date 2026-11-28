/** Re-mounts on every navigation so the new page rises into place. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
