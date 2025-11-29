
import Link from 'next/link';

const HomePage = () => {

  return (
    <div className="
        flex flex-col items-center justify-center h-[100vh]  
        ">
      <div className='h-[300px] w-[30%] bg-gray-100  text-black flex items-center justify-center flex-col rounded-md '>
        <h1>Welcome to Tic-Tac-Toe!</h1>

        <Link href="/game" className='rounded-xl bg-black text-white px-2 '>
          start game
        </Link>

      </div>


    </div>
  );
};

export default HomePage;