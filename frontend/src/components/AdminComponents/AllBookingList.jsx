import React from "react";
import { IoClose } from "react-icons/io5";
import { useSelector } from "react-redux";
function AllBookingList({ handleCloseInfo }) {
  const { allBookingDetails } = useSelector((state) => state.admin);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [bookingDetails, setBookingDetails] = React.useState(allBookingDetails);
  const [isSortMenuOpen, setIsSortMenuOpen] = React.useState(false);
  const itemsPerPage = 6; // Number of rows per page
  const totalPages = Math.ceil(bookingDetails.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = bookingDetails.slice(indexOfFirstItem, indexOfLastItem);
  const handleSortMenu = () => {
    setIsSortMenuOpen(!isSortMenuOpen);
  };
  const handleSortItams = (e) => {
    if (e.target.innerText === "All Booking") {
      setBookingDetails(allBookingDetails);
    } else if (e.target.innerText === "Only Pending Booking") {
      const itams = allBookingDetails.filter((i) => i.status === "pending");
      setBookingDetails(itams);
    } else if (e.target.innerText === "Only Accepted Booking") {
      const itams = allBookingDetails.filter((i) => i.status === "accepted");
      setBookingDetails(itams);
    } else if (e.target.innerText === "Only Completed Booking") {
      const itams = allBookingDetails.filter((i) => i.status === "completed");
      setBookingDetails(itams);
    } else if (e.target.innerText === "Only Cancelled Booking") {
      const itams = allBookingDetails.filter((i) => i.status === "cancelled");
      setBookingDetails(itams);
    }

    setIsSortMenuOpen(false);
  };
  return (
    <>
      <div className="h-full w-full flex flex-col justify-center bg-white/45">
        <div className="flex items-center justify-between p-3">
          <h2 className="font-bold text-2xl text-center">
            All Booking Information
          </h2>
          <IoClose
            className=" text-3xl cursor-pointer"
            onClick={handleCloseInfo}
          />
        </div>
        <div className="w-full  relative flex items-center justify-between ">
          <p className=" p-2 text-lg ">
            Total Booking No:{" "}
            <span className=" font-bold text-xl">
              {allBookingDetails.length}
            </span>
          </p>
          <div>
            <button
              className=" mr-3 font-semibold p-2 rounded-md text-lg cursor-pointer  hover:bg-red-400 hover:text-white duration-700 "
              onClick={handleSortMenu}
            >
              Sort By
            </button>
            <div
              className={`${
                isSortMenuOpen
                  ? "absolute top-11 right-2 bg-red-300 text-white font-semibold rounded-md p-1"
                  : "hidden"
              }`}
            >
              <ul>
                <li
                  className=" p-1 hover:bg-red-400 duration-500 rounded-md cursor-pointer"
                  onClick={handleSortItams}
                >
                  All Booking{" "}
                </li>
                <li
                  className=" p-1 hover:bg-red-400  duration-500 rounded-md cursor-pointer "
                  onClick={handleSortItams}
                >
                  Only Pending Booking{" "}
                </li>
                <li
                  className=" p-1 hover:bg-red-400 duration-500 rounded-md cursor-pointer"
                  onClick={handleSortItams}
                >
                  Only Accepted Booking{" "}
                </li>
                <li
                  className=" p-1 hover:bg-red-400  duration-500 rounded-md cursor-pointer"
                  onClick={handleSortItams}
                >
                  Only Completed Booking{" "}
                </li>
                <li
                  className=" p-1 hover:bg-red-400duration-500 rounded-md cursor-pointer"
                  onClick={handleSortItams}
                >
                  Only Cancelled Booking{" "}
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="h-full w-full p-1 mb-10 overflow-auto  font-secondary hiddenScrollber">
          <table className=" w-full ">
            <thead>
              <tr className="w-full">
                <th className="border-2 text-left p-2">Booking Id</th>
                <th className="border-2 text-left p-2">User Name</th>
                <th className="border-2 text-left p-2">Captain Name</th>
                <th className="border-2 text-left p-2">Status</th>
                <th className="border-2 text-left p-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.length > 0 ? (
                currentItems.map((data) => (
                  <tr key={data._id}>
                    <td className="border-1 text-left p-2">{data._id}</td>
                    <td className="border-1 text-left p-2">
                      {data.userName.firstName} {data.userName.lastName}
                    </td>
                    <td className="border-1 text-left p-2">
                      {data.selectedCaptainName.firstName}{" "}
                      {data.selectedCaptainName.lastName}
                    </td>
                    <td className="border-1 text-left p-2">
                      {data.status === "pending" && (
                        <p className="text-lg text-yellow-300">Pending</p>
                      )}
                      {data.status === "accepted" && (
                        <p className="text-lg text-blue-400">Accepted</p>
                      )}
                      {data.status === "completed" && (
                        <p className="text-lg text-green-400">Completed</p>
                      )}
                      {data.status === "cancelled" && (
                        <p className="text-lg text-red-600">Cancelled</p>
                      )}
                    </td>
                    <td className="border-1 text-left p-2">
                      {new Date(data.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              ) : (
                <>
                  <tr>no data found</tr>
                </>
              )}
            </tbody>
          </table>
          <div className="flex justify-center items-center mt-4 space-x-2">
            <button
              className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Prev
            </button>
            <span className="px-4 py-2 bg-white border">
              {currentPage} / {totalPages}
            </span>
            <button
              className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default AllBookingList;
