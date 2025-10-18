
export default function Home() {
  return (
     <div className="max-w-xs mx-auto bg-white rounded-lg shadow-md p-6 text-center md:max-w-sm lg:max-w-md">
    <img src="ako.png" alt="Profile"
    className="w-24 h-24 mx-auto rounded-full mb-4"/>
    <h2 className="text-lg text-purple-600 font-bold">Kent Dominic P. Villafuerte</h2>
    <p className="text-pink-600 text-sm mb-4">Pinaka-gwapo sa Holy Cross</p>
    <div className="flex justify-center space-x-4">
    <a href="#" className="text-blue-600 hover:text-purple-500 font-bold transition-colors">Facebook</a>
    <a href="#" className="text-red-600 hover:text-purple-700 font-bold transition-colors">Instagram</a>
      </div>
    </div>
  );
}
