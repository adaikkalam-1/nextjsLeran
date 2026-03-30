const Button = ({ title, onClick }) => {
  return (
    <div>
      <button
        onClick={onClick}
        className="bg-[#fff2c3] text-[#ebc332] border-2 border-[#ebc332] px-6 py-1 rounded   "
      >
        {title}
      </button>
    </div>
  );
};

export default Button;
