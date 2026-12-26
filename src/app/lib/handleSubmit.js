export const handleSubmit = async (e, endpoint, onSuccess) => {
  e.preventDefault();

  const form = e.currentTarget;
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();
   

    if (!response.ok) {
      throw new Error(result.message || "Failed to submit enquiry");
    }

    alert(result.message || "Enquiry submitted successfully!");

    form.reset();

    if (onSuccess) {
      onSuccess(result);
    }

  } catch (error) {
    console.error("Enquiry Error:", error);
    alert(error.message || "Something went wrong");
  }
};

