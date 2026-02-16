import SinglDetil from "../components/SinglDetil";

const  SinglePage = async ({ params }: { params: Promise<{ singlid: string }> }) => {
  const { singlid } = await params;
  const data = await fetch(
    `https://api.spicezgold.com/api/products/${singlid}`,
    { next: { revalidate: 3600 } }
  );
  const singleData = await data.json();
  console.log(singleData);
  
  return <div>
    <SinglDetil  {...singleData}/>
  </div>;
}
export default SinglePage;
