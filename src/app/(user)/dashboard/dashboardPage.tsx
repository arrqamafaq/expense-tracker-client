"use client";

import TransactionRow from "@/components/custom/transactionRow";
import CategoryLimits from "@/components/pages/categoryLimits";
import Card from "@/components/ui/card";
import { EmptyState, ErrorState, Loading } from "@/components/ui/feedback";
import PageHeader from "@/components/ui/pageHeader";
import { app_Urls } from "@/core/constants/routes/app-urls";
import { GetCategoriesWithLimits } from "@/core/services/category/categoryService";
import { GetAllTransactions } from "@/core/services/transaction/transactionService";
import { GetWallets } from "@/core/services/wallet/walletService";
import { TransactionType } from "@/enums/enums";
import useFetch from "@/hooks/use-fetch";
import { formatMoney } from "@/lib/format";
import { TransactionBasicResponse } from "@/schema/transaction/models/responseModels";
import Link from "next/link";

const recentCount = 6;

function totalThisMonth(
  transactions: TransactionBasicResponse[],
  type: TransactionType,
) {
  const now = new Date();

  return transactions
    .filter((item) => {
      const date = new Date(item.transactionDate);
      return (
        item.transactionType === type &&
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear()
      );
    })
    .reduce((total, item) => total + item.amount, 0);
}

const DashboardPage = () => {
  const wallets = useFetch(GetWallets);
  const transactions = useFetch(GetAllTransactions);
  const limits = useFetch(GetCategoriesWithLimits);

  const error = wallets.error ?? transactions.error;

  if (error) {
    return (
      <ErrorState
        message={error}
        onRetry={() => {
          wallets.reload();
          transactions.reload();
          limits.reload();
        }}
      />
    );
  }

  if (!wallets.data || !transactions.data) return <Loading />;

  const balance = wallets.data.reduce(
    (total, wallet) => total + wallet.totalMoney,
    0,
  );
  const recent = transactions.data.slice(0, recentCount);

  return (
    <>
      <PageHeader title="Dashboard" />

      <Card className="mb-8 grid gap-6 p-5 sm:grid-cols-[2fr_1fr_1fr] sm:items-end sm:p-6">
        <div>
          <p className="text-sm text-muted">Total balance</p>
          <p className="mt-1 text-4xl font-semibold tracking-tight break-all tabular-nums">
            {formatMoney(balance)}
          </p>
        </div>
        <div>
          <p className="text-sm text-muted">Income this month</p>
          <p className="mt-1 text-xl font-medium text-accent tabular-nums">
            {formatMoney(
              totalThisMonth(transactions.data, TransactionType.Income),
            )}
          </p>
        </div>
        <div>
          <p className="text-sm text-muted">Expenses this month</p>
          <p className="mt-1 text-xl font-medium text-danger tabular-nums">
            {formatMoney(
              totalThisMonth(transactions.data, TransactionType.Expense),
            )}
          </p>
        </div>
      </Card>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <section>
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="font-semibold">Recent transactions</h2>
            <Link
              href={app_Urls.transaction}
              className="text-sm text-accent hover:underline"
            >
              View all
            </Link>
          </div>
          <Card>
            {recent.length === 0 ? (
              <EmptyState
                title="No transactions yet"
                description="Add your first income or expense from the Transactions page."
              />
            ) : (
              <ul className="divide-y divide-line">
                {recent.map((transaction) => (
                  <TransactionRow
                    key={transaction.id}
                    transaction={transaction}
                  />
                ))}
              </ul>
            )}
          </Card>
        </section>

        <CategoryLimits categories={limits.data} error={limits.error} />
      </div>
    </>
  );
};

export default DashboardPage;
