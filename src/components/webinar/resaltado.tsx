// Convierte **texto** en negritas y __texto__ en subrayado de color, para que un párrafo largo se lea a saltos.
export function Resaltado({ texto }: { texto: string }) {
  return texto.split(/(\*\*[^*]+\*\*|__[^_]+__)/g).map((parte, i) => {
    if (parte.startsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-tinta">
          {parte.slice(2, -2)}
        </strong>
      );
    }
    if (parte.startsWith("__")) {
      return (
        <span
          key={i}
          className="font-semibold text-tinta underline decoration-punto decoration-[3px] underline-offset-4"
        >
          {parte.slice(2, -2)}
        </span>
      );
    }
    return parte;
  });
}
