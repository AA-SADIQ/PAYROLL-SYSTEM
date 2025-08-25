export const login = async () => {
  try {
    const apiResponse = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    if (!apiResponse.ok) {
      console.log("we did not get an OK response:");
    }

    const data = await apiResponse.json();

    console.log(data);
  } catch (error) {
    console.log("Handled error", error);
  }
};
// login();
