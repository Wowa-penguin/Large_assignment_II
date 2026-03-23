const BubblesEndpoint = async (id: string) => {
  const res = await fetch(`http://localhost:3500/api/bubbles/${id}`);

  if (!res.ok) throw new Error("faild to get bubbles");

  return res.json();
};

export default BubblesEndpoint;
