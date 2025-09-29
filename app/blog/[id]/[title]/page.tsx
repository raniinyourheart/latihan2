import BlogCard from "../../components/Blogcard";

export default function BlogDetail({
  params,
}: {
  params: { id: string; title: string };
}) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Detail Blog</h1>
      {/* BlogCard dipanggil, props id & title diisi dari params */}
      <BlogCard id={params.id} title={params.title} />
    </div>
  );
}
