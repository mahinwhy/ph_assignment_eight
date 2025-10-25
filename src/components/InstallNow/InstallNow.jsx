import { useState, useEffect } from "react";
import { getStoredBook, addToStoredDB } from '../../utility/addToDB'; 

const InstallNow = ({ id }) => {
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
      const installedList = getStoredBook();
      setIsInstalled(installedList.includes(id));
  }, [id]);

  const handleClick = () => {
    addToStoredDB(id);
    setIsInstalled(true); 
  };

  return (
    <button
      onClick={!isInstalled ? handleClick : undefined}
      disabled={isInstalled}
      className={`btn m-2 text-white text-[20px] py-[14px] px-[20px] 
        ${isInstalled ? "bg-gray-400 cursor-not-allowed" : "bg-[#00D390]"}`}
    >
      {isInstalled ? "Installed" : "Install Now (291 MB)"}
    </button>
  );
};

export default InstallNow;