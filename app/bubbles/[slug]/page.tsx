const BubblesDetailed = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  console.log(slug);

  return (
    <div>
      <h1>Hello</h1>
    </div>
  );
};

export default BubblesDetailed;
