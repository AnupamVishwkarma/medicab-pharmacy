import toast from "react-hot-toast";

const AxiosToastError = (error) => {
  if (error.response) {
    const msg = error.response.data?.message || "Server error occurred!";
    toast.error(msg);
  } else if (error.request) {
    toast.error("No response from the server. Please try again later.");
  } else {
    toast.error("Something went wrong!");
  }
};

export default AxiosToastError;
