import { useState } from "react";
import { FaQuoteRight } from "react-icons/fa";
import { users } from "./users"; 

function TestimonialCards() {
  const [activeUser, setActiveUser] = useState(0);

  return (
    <section className="text-black w-full flex flex-col gap-6 min-[900px]:flex-row ">
      {/* Users */}
      <div className="w-full flex justify-center items-center gap-4 min-[900px]:flex-col min-[900px]:justify-start">
        {users.map((user, index) => {
          const isActive = activeUser === index;

          return (
            <div
              key={index}
              onClick={() => setActiveUser(index)}
              className={`
                flex items-center cursor-pointer
                transition-all duration-300 ease-in-out
                rounded-3xl
                py-1 px-4 pr-1 gap-3
                ${isActive ? "bg-white shadow-xl" : "bg-transparent"}
                w-auto min-[900px]:w-full
                min-[900px]:transition-colors min-[900px]:duration-200 min-[900px]:ease-in-out
              `}
            >
              <img
                src={user.img}
                alt="user image"
                className="size-14 sm:size-20 rounded-full shrink-0 object-cover"
              />

              {/* Text */}
              <div
                className={`
                  flex flex-col gap-1 items-start whitespace-nowrap overflow-hidden
                  transition-all duration-300 ease-in-out
                  ${isActive ? "max-w-[200px] opacity-100 ml-1" : "max-w-0 opacity-0"}
                  min-[900px]:max-w-full
                  min-[900px]:opacity-100
                  min-[900px]:ml-3
                `}
              >
                <h4 className="font-semibold text-black">{user.name}</h4>
                <p className="text-sebTextColor text-sm dir-l">{user.username}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Texts */}
      <div className="w-full relative p-8 pt-12 mx-auto text-center bg-white rounded-3xl shadow-xl">
        <FaQuoteRight size={80} className="text-gray-300 absolute top-2 right-2 opacity-50" />
        <div className="relative text-sm z-20 flex flex-col gap-12">
          <h4 className="text-xl font-bold">{users[activeUser].title}</h4> 
          <div className="flex flex-col gap-8">
            {users[activeUser].text.map((paragraph, i) => (
              <p key={i}>{paragraph}</p> 
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialCards;
