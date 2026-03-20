const Resume = () => {
  const viewUrl = "https://drive.google.com/file/d/15UH75bVWcMgIGvLebxXjCdz9-yAeN9Zk/preview";
  const downloadUrl = "https://drive.google.com/file/d/15UH75bVWcMgIGvLebxXjCdz9-yAeN9Zk/view?usp=sharing";

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-200 flex flex-col items-center py-10 px-4">
      <br />  <h3 className="text-4xl  text-gray-900 mb-8 text-center">
        My Resume
      </h3>

      <div className="w-full max-w-5xl bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-200">
        <iframe
          src={viewUrl}
          title="Himanshu Maurya Resume"
          className="w-full h-[85vh]"
        />
      </div>

      <a
        href={downloadUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-block bg-blue-600 text-white px-8 py-3 rounded-full font-medium text-lg shadow-lg hover:bg-blue-700 transition duration-300 transform hover:scale-105"
      >
        Download Resume
      </a>
    </div>
  );
};

export default Resume;
