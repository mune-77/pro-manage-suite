const BaseButton = ({
  children,
  onClick,
  variant ,
  type = "button",
  style,
}) => {
  return (
    <button
      type={type}
      className={`btn btn-${style} rounded-4 mt-3 px-3 fw-semibold`}
      style={style}
      onClick={onClick}
    >
      {children}
    </button>
  );
};
export default BaseButton;
