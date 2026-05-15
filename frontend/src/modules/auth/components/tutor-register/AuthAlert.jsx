export default function AuthAlert({
    type,
    message,
  }) {
  
    const styles = {
      error:
        "bg-red-50 border-red-200 text-red-600",
  
      success:
        "bg-green-50 border-green-200 text-green-600",
    };
  
    return (
      <div className={`
        border
        px-4
        py-3
        rounded-2xl
        text-sm
        ${styles[type]}
      `}>
        {message}
      </div>
    );
  }