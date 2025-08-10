function Button({ text, onClick }) {
  const styles = { backgroundColor: "#7950f2", color: "#fff" };
  return (
    <button style={styles} onClick={onClick}>
      {text}
    </button>
  );
}

export default Button;
