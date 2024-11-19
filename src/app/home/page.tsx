import HomeNav from "../components/shared/Navbar/HomeNav";

const Homepage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="w-[812px] h-[375px] bg-[url('/home-bg-forest.svg')] bg-[#081626] text-white relative">
        <HomeNav />
      </div>
    </div>
  );
};

export default Homepage;
