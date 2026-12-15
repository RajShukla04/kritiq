import ButtonK from "./button";
import CodePreview from "./codePreview";
import Footer from "./footer";
import GridBoxes from "./gridboxes";
const Landing = () => {
  const HandleLogout = async () => {
    
  };
  return (
    <div className="flex flex-col gap-10 items-center my-20 px-30">
      <section className="backdrop-blur-md rounded-full px-5 py-2 bg-white/10 text-[#a89cf8]">
        <span className="text-green-600 text-xl animate-pulse "> • </span>{" "}
        Powered by MiniMax M2.7 via NVIDIA{" "}
      </section>
      <section className=" flex flex-col gap-10 items-center">
        <h1 className="text-6xl text-center">
          Review code smarter with{" "}
          <span className="bg-[linear-gradient(135deg,#A89CF8,#4CAF82)] bg-clip-text text-transparent">
            AI feedback
          </span>
        </h1>
        <p className="text-center text-gray-600 text-2xl">
          Paste your code, select a language, hit review. Get detailed AI
          feedback on quality, bugs, security and style — streamed in real time
          via Socket.io.
        </p>
      </section>
      <section className="flex gap-8">
        <ButtonK text="Get Reviewing free" varient="primary"></ButtonK>
        <ButtonK text="see a demo" varient="outline"></ButtonK>
      </section>
      <section>
        <CodePreview />
      </section>
      <section>
        <GridBoxes />
      </section>
      <section>
        <Footer />
      </section>
    </div>
  );
};

export default Landing;
