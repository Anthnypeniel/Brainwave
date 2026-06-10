import { loading } from "../assets";

const generating = ({ className }) => {
  return (
    <div
      className={`flex items-center h-[3.5rem] px-6 rounded-[1.7rem] bg-n-8/80 ${className || '' } text-base `}
    >
      <img src={loading} className="w-5 h-5 mr-4 " alt="loading" />
      AI is generating
    </div>
  );
};

export default generating;
