export default function Home()  {
  return (
    <main className='p-6 text-center'>
      <h1 className='text-4xl text-bold text-blue-600'>
          Welcome to leadApp
      </h1>
      <p className="mt-4 text-gray-700">
         Asimple next.js app i have mastered in 2 hours.
      </p>
      <a
       href="/about"
       className="mt-6 inline-block px-6 py-2 bg-green-500 text-white rounded-lg"
      >
       Go about page
      </a> 
    </main>
  );
}