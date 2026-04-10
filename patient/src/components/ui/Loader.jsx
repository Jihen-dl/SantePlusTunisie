// src/components/ui/Loader.jsx
function Loader() {
    return (
      <div className="w-full text-center py-10">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-500 mx-auto"></div>
        <p className="mt-4 text-gray-600">Chargement...</p>
      </div>
    );
  }
  
  export default Loader;
  