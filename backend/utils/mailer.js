import sgMail from "@sendgrid/mail";

export const sendPriceAlert = async (email, product) => {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);

  await sgMail.send({
    to: email,
    from: "rimjhim.gondane@gmail.com",
    subject: "Price Drop Alert 🚨",
    text: `Price dropped!

${product.title}
₹${product.price}

${product.productUrl}`,
  });
};
