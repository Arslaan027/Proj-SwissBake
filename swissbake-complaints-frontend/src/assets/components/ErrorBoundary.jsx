import React, { Component } from "react";
import errorImage from "../../assets/img/errorImage2.png";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught an error:", error, info);
  }

  logoutHandler = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      console.log("Error Object:", this.state.error);
      return (
        <div className="flex items-center justify-center min-h-screen ">
          <div className="flex flex-col gap-5 justify-center items-center p-8 rounded-lg text-center">
            <img src={errorImage} alt="error Image" className="w-[35rem]" />
            <div className="flex flex-col gap-3">
              <h1 className="text-6xl font-extrabold text-primary/30" style={{fontFamily:"Big Shoulders Inline"}}>Opps! Something Went Wrong.</h1>
              <p className="text-gray-600/50 mb-6 text-2xl">
                We're experiencing an unexpected issue. Please try refreshing
                the page or come back later.
              </p>
            </div>
            <div className="flex gap-5 justify-center items-center">
              <button
                onClick={this.logoutHandler}
                className="btn btn-primary btn-outline"
              >
                Logout
              </button>
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-primary text-white font-semibold rounded-md hover:bg-secondary transition"
              >
                Refresh Page
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
