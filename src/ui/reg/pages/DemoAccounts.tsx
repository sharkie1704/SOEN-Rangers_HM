import { DEMO_ACCOUNTS, DEMO_ACCOUNT_GROUPS, DEMO_PASSWORD } from "./demoAccountData";

interface DemoAccountsProps {
  onSelect: (email: string, password: string) => void;
}

export default function DemoAccounts({ onSelect }: DemoAccountsProps) {
  return (
    <section className="demo-accounts" aria-labelledby="demo-accounts-heading">
      <p id="demo-accounts-heading" className="demo-accounts-intro">
        Demo accounts · click to fill · password <code>{DEMO_PASSWORD}</code>
      </p>
      {DEMO_ACCOUNT_GROUPS.map((group) => (
        <div className="demo-accounts-group" key={group} role="group" aria-label={group}>
          <span className="demo-accounts-group-label">{group}</span>
          <div className="demo-accounts-chips">
            {DEMO_ACCOUNTS.filter((account) => account.group === group).map((account) => (
              <button
                key={account.email}
                type="button"
                className="demo-chip"
                title={account.email}
                onClick={() => onSelect(account.email, DEMO_PASSWORD)}
              >
                {account.label}
              </button>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
