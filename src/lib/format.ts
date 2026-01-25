const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const day = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export const formatMoney = (amount: number) => money.format(amount);

export const formatDate = (date: string) => day.format(new Date(date));
