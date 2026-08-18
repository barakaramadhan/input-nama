import React, {useState, useRef} from "react";

function TugasPraktik() {
    const inputRef = useRef();
    const [hasil, setHasil] = useState("");

    const tampilkanNama = () => {
        setHasil(inputRef.current.value);
    }


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-md">

        <h1 className="text-2xl font-bold mb-4">
          Input Nama
        </h1>

        <input
          ref={inputRef}
          placeholder="Masukkan nama"
          className="w-full border rounded-lg px-4 py-2"
        />

        <button
          onClick={tampilkanNama}
          className="w-full mt-4 bg-blue-500 text-white py-2 rounded-lg"
        >
          Tampilkan
        </button>

        <h2
         className="mt-6 text-xl font-bold text-center">
          Hallo apakah nama anda <span className="text-blue-500 font-bold">{hasil} </span> 
        </h2>

      </div>
    </div>
  );
}

export default TugasPraktik;