const sendSlackNotification = async (message) => {
  const webhookUrl = "https://hooks.slack.com/services/YOUR/WEBHOOK/URL"; // Replace with your actual webhook URL

  try {
    await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: message }),
    });
  } catch (error) {
    console.error("Error sending Slack notification:", error);
  }
};

export { sendSlackNotification };
