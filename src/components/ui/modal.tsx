import { useState } from "react";
import { IconX } from "@tabler/icons-react";
import { cn } from "@/lib/cn";

const baseStyle =
  "w-full max-w-xl flex flex-col px-5 py-5 rounded-xl bg-zinc-950 text-zinc-300 absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%]";

interface ModalProps {
  title: string;
  children: React.ReactNode;
  button?: boolean;
}
const Modal = ({ title, children, button = false }: ModalProps) => {
  const [isActive, setActive] = useState(true);

  if (!isActive) return null;
  return (
    <div className="absolute inset-0 w-full h-screen bg-zinc-900/50 backdrop-blur-sm z-50">
      <div className={baseStyle}>
        <div className="flex justify-baseline items-center">
          <div className="flex-1 text-lg font-semibold">{title}</div>
          {button ? (
            <div className="flex justify-end ">
              <IconX
                size={20}
                onClick={() => setActive(false)}
                className=" hover:text-zinc-500 hover:scale-[.98] cursor-pointer"
              />
            </div>
          ) : (
            ""
          )}
        </div>
        {children}
      </div>
    </div>
  );
};
export default Modal;
