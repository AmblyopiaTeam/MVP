import { Avatar, Badge, Button, Card, initials } from "../ui";
import { accountsService } from "../../services/accounts.service";
import { gamesService } from "../../services/games.service";
import type { Account, Game } from "../../types/admin";
import { Async, fmtDate, run, useLoad, useNav } from "../../hooks";

export function GenericDetail({ kind }: { kind: "account" | "game" }) {
  const { sel, go } = useNav();
  return kind === "account" ? (
    <AccountDetail
      id={sel.accountId}
      onBack={() => go("accounts")}
    />
  ) : (
    <GameDetail id={sel.gameId} onBack={() => go("games")} />
  );
}

function AccountDetail({
  id,
  onBack,
}: {
  id?: number;
  onBack: () => void;
}) {
  const q = useLoad<Account>(
    () => id ? accountsService.get(id) : Promise.reject(new Error("Choose an account.")),
    [id],
  );
  return (
    <Async q={q}>{(account) => (
      <Card className="mx-auto max-w-3xl p-6">
        <div className="flex items-center gap-4">
          <Avatar text={initials(account.fullName)} className="size-16 text-lg" />
          <div>
            <h2 className="font-display text-2xl font-semibold">{account.fullName}</h2>
            <p className="text-sm text-muted-foreground">{account.email}</p>
          </div>
          <Badge tone={account.isActive ? "green" : "slate"}>
            {account.isActive ? "Active" : "Disabled"}
          </Badge>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            ["Type", account.role],
            ["Phone", account.phone ?? "—"],
            ["Created", fmtDate(account.createdAt)],
            ["Linked children", String(account.children)],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-slate-50 p-4">
              <p className="text-[10px] text-muted-foreground">{label}</p>
              <p className="mt-1 text-sm font-bold">{value}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <Button
            variant="secondary"
            onClick={async () => {
              if (await run(accountsService.setActive(account.id, !account.isActive), account.isActive ? "Account disabled" : "Account enabled")) q.reload();
            }}
          >
            {account.isActive ? "Disable account" : "Enable account"}
          </Button>
          <Button
            variant="danger"
            onClick={async () => {
              if (confirm("Delete this account?") && (await run(accountsService.remove(account.id), "Account deleted"))) onBack();
            }}
          >
            Delete account
          </Button>
          <Button variant="ghost" onClick={onBack}>Back</Button>
        </div>
      </Card>
    )}</Async>
  );
}

function GameDetail({
  id,
  onBack,
}: {
  id?: number;
  onBack: () => void;
}) {
  const q = useLoad<Game>(
    () => id ? gamesService.get(id) : Promise.reject(new Error("Choose a game.")),
    [id],
  );
  return (
    <Async q={q}>{(game) => (
      <Card className="mx-auto max-w-3xl p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold">{game.name}</h2>
          <Badge tone={game.isActive ? "green" : "slate"}>
            {game.isActive ? "Active" : "Disabled"}
          </Badge>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          {game.category ?? game.type} · {game.description}
        </p>
        <div className="mt-6 grid grid-cols-3 gap-3 text-center text-xs">
          <div className="rounded-xl bg-emerald-50 p-4">
            <b className="block text-xl">{game.usage?.plays}</b>plays
          </div>
          <div className="rounded-xl bg-amber-50 p-4">
            <b className="block text-xl">{game.usage?.unfinished}</b>unfinished
          </div>
          <div className="rounded-xl bg-blue-50 p-4">
            <b className="block text-xl">{game.usage?.avgScore}</b>avg score
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <Button
            variant="secondary"
            onClick={async () => {
              if (await run(gamesService.update(game.id, { isActive: !game.isActive }), "Updated")) q.reload();
            }}
          >
            {game.isActive ? "Disable game" : "Enable game"}
          </Button>
          <Button
            variant="danger"
            onClick={async () => {
              if (confirm("Delete this game?") && (await run(gamesService.remove(game.id), "Game deleted"))) onBack();
            }}
          >
            Delete game
          </Button>
          <Button variant="ghost" onClick={onBack}>Back</Button>
        </div>
      </Card>
    )}</Async>
  );
}
