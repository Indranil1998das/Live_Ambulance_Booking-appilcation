const UserInformation = ({ user }) => {
  if (!user)
    return (
      <div className="max-w-md mx-auto mt-8 p-6 rounded-xl shadow-md bg-white text-center text-gray-500">
        No user data available.
      </div>
    );

  return (
    <div className="max-w-md mx-auto mt-8 p-6 rounded-xl shadow-md bg-white">
      <div className="flex items-center mb-6">
        <img
          src={
            user.profilePhotoUrl ||
            `https://ui-avatars.com/api/?name=${user.fullName.firstName}+${user.fullName.lastName}`
          }
          alt="User Avatar"
          className="w-20 h-20 rounded-full mr-4 border border-gray-200 object-cover"
        />
        <div>
          <h2 className="text-2xl font-semibold mb-1">
            {user.fullName.firstName} {user.fullName.lastName}
          </h2>
          <span className="text-gray-500 text-sm">{user.role || "User"}</span>
        </div>
      </div>
      <div className="mb-3">
        <span className="font-medium text-gray-700">Email:</span>{" "}
        <span className="text-gray-600">{user.email}</span>
      </div>
      <div className="mb-3">
        <span className="font-medium text-gray-700">Phone:</span>{" "}
        <span className="text-gray-600">{user.phoneNumber}</span>
      </div>
    </div>
  );
};

export default UserInformation;
