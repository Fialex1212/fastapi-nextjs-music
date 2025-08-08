import LibraryTabs from "@/components/LibraryTabs";

export default function LibraryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <div>
        <LibraryTabs />
      </div>
      <div>{children}</div>
    </div>
  );
}
