import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, LockKeyhole, ShieldCheck, XCircle } from 'lucide-react';
import { ApiError, api, type McpAuthorizationRequest } from '../lib/api';
import { session } from '../lib/session';
import { useGoogleAuth } from '../hooks/useGoogleAuth';
import { Logo } from '../components/Logo/Logo';

const PERMISSION_DESCRIPTIONS: Record<string, string> = {
  'Consultar suas categorias': 'O Gemini poderá consultar os nomes, identificadores e tipos das suas categorias para classificar corretamente uma movimentação.',
  'Criar categorias após sua confirmação': 'O Gemini poderá criar uma categoria de receita ou despesa quando você pedir e confirmar. Categorias existentes não serão duplicadas.',
  'Registrar receitas e despesas após sua confirmação': 'O Gemini poderá registrar o tipo, valor, descrição, categoria e data que você informar, sempre após sua confirmação.',
  'Consultar transações quando você solicitar': 'Quando você pedir uma consulta, o Gemini poderá receber os registros correspondentes aos filtros informados, incluindo valores, datas, descrições e categorias.',
  'Consultar resumo financeiro do período solicitado': 'O Gemini poderá consultar totais de receitas, despesas, saldo do período e valores agrupados por categoria. Os totais consideram movimentações confirmadas.',
};

export function McpAuthorizePage() {
  const requestId = new URLSearchParams(window.location.search).get('request_id') ?? '';
  const [authorization, setAuthorization] = useState<McpAuthorizationRequest | null>(null);
  const [authenticated, setAuthenticated] = useState(session.isAuthenticated());
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loadingRequest, setLoadingRequest] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const { googleButtonRef } = useGoogleAuth(
    () => {
      setAuthenticated(true);
      setError('');
    },
    setError,
    'signin_with',
    !authenticated,
  );

  useEffect(() => {
    document.title = 'Conectar ao Gemini | CifraWealth';
    if (!requestId) {
      setError('A solicitação de conexão não foi encontrada. Volte ao Gemini e tente novamente.');
      setLoadingRequest(false);
      return;
    }

    let active = true;
    api.getMcpAuthorizationRequest(requestId)
      .then((result) => {
        if (active) setAuthorization(result);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : 'Não foi possível carregar a solicitação.');
      })
      .finally(() => {
        if (active) setLoadingRequest(false);
      });

    const unsubscribe = session.subscribe(() => setAuthenticated(session.isAuthenticated()));
    return () => {
      active = false;
      unsubscribe();
    };
  }, [requestId]);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const result = await api.login({ email, password });
      session.save(result.token, result.user);
      setAuthenticated(true);
      setPassword('');
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : 'Não foi possível entrar na sua conta.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleApprove() {
    setSubmitting(true);
    setError('');
    try {
      const result = await api.approveMcpAuthorizationRequest(requestId);
      window.location.assign(result.redirect_url);
    } catch (cause) {
      if (cause instanceof ApiError && cause.status === 401) {
        session.clear();
        setAuthenticated(false);
      }
      setError(cause instanceof Error ? cause.message : 'Não foi possível autorizar a conexão.');
      setSubmitting(false);
    }
  }

  async function handleDeny() {
    setSubmitting(true);
    setError('');
    try {
      const result = await api.denyMcpAuthorizationRequest(requestId);
      window.location.assign(result.redirect_url);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Não foi possível recusar a conexão.');
      setSubmitting(false);
    }
  }

  return (
    <main id="conteudo-principal" className="min-h-screen bg-canvas px-4 py-8 text-foreground sm:px-6">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-xl flex-col justify-center">
        <div className="mb-7 flex justify-center">
          <Logo showTagline />
        </div>

        <section className="overflow-hidden rounded-3xl border border-line bg-elevated shadow-xl">
          <div className="border-b border-line px-6 py-7 text-center sm:px-8">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent-ink">
              <ShieldCheck size={28} />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Conexão segura</p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight">Conectar ao Gemini</h1>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted">
              Autorize o Gemini a executar ações específicas na sua conta CifraWealth.
            </p>
          </div>

          <div className="space-y-6 px-6 py-6 sm:px-8">
            {loadingRequest ? (
              <p className="text-center text-sm text-muted" role="status">Validando solicitação...</p>
            ) : !authorization ? (
              <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-600" role="alert">
                {error || 'Esta solicitação não está mais disponível.'}
              </div>
            ) : !authenticated ? (
              <>
                <div className="rounded-2xl border border-line bg-canvas/60 p-4">
                  <p className="text-sm text-muted">Aplicativo solicitante</p>
                  <p className="mt-1 font-semibold">{authorization.client_name}</p>
                </div>
                <div>
                  <h2 className="text-sm font-semibold">Entre na sua conta para continuar</h2>
                  <p className="mt-1 text-sm text-muted">Use a mesma conta que você utiliza no CifraWealth.</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium">E-mail</span>
                    <input
                      type="email"
                      autoComplete="username"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      className="w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                      placeholder="seu@email.com"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium">Senha</span>
                    <input
                      type="password"
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      className="w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                      placeholder="Sua senha"
                    />
                  </label>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? 'Entrando...' : 'Entrar e continuar'}
                  </button>
                </form>

                <div className="flex items-center gap-3 text-xs text-muted">
                  <span className="h-px flex-1 bg-line" />
                  ou
                  <span className="h-px flex-1 bg-line" />
                </div>
                <div ref={googleButtonRef} className="flex min-h-11 justify-center" />
                <p className="text-center text-xs text-muted">
                  Ainda não tem conta? <a className="font-semibold text-accent-ink underline" href="/register">Crie sua conta</a> e depois inicie a conexão novamente pelo Gemini.
                </p>
              </>
            ) : (
              <>
                <div className="rounded-2xl border border-line bg-canvas/60 p-4">
                  <p className="text-sm text-muted">Você está conectando</p>
                  <p className="mt-1 font-semibold">{authorization.client_name}</p>
                  <div className="mt-1 flex items-center justify-between gap-3">
                    <p className="text-xs text-muted">{session.getUser()?.email}</p>
                    <button
                      type="button"
                      onClick={() => {
                        session.clear();
                        setAuthenticated(false);
                        setError('');
                      }}
                      className="text-xs font-semibold text-accent-ink underline underline-offset-2"
                    >
                      Trocar conta
                    </button>
                  </div>
                </div>

                <div>
                  <h2 className="text-sm font-semibold">Permissões solicitadas</h2>
                  <div className="mt-3 space-y-3">
                    {authorization.permissions.map((permission) => (
                      <div key={permission} className="flex gap-3 rounded-xl border border-line p-4">
                        <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-500" size={19} />
                        <div>
                          <p className="text-sm font-semibold">{permission}</p>
                          <p className="mt-1 text-xs leading-5 text-muted">
                            {PERMISSION_DESCRIPTIONS[permission] ?? 'O Gemini poderá utilizar esta funcionalidade conforme sua solicitação.'}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-xs leading-5 text-muted">
                  <LockKeyhole className="mt-0.5 shrink-0 text-amber-600" size={18} />
                  <p>O acesso é limitado às permissões acima. Quando você solicitar, o Gemini poderá receber transações filtradas e resumos financeiros do período escolhido. Ele não poderá transferir dinheiro, editar ou excluir registros, nem acessar contas bancárias externas. Você poderá revogar a conexão no gerenciamento de apps conectados do Gemini.</p>
                </div>

                <p className="text-xs leading-5 text-muted">
                  Esta autorização vale para a conta exibida acima. O Gemini deverá pedir sua confirmação antes de criar cada categoria ou movimentação. A consulta de dados financeiros só deverá ocorrer quando você solicitar.
                </p>
                {error && <p className="rounded-lg bg-red-500/5 p-3 text-sm text-red-600" role="alert">{error}</p>}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleDeny}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-line px-4 py-3 text-sm font-semibold transition hover:bg-hover disabled:opacity-60"
                  >
                    <XCircle size={17} /> Recusar
                  </button>
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleApprove}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
                  >
                    <ShieldCheck size={17} /> {submitting ? 'Autorizando...' : 'Autorizar Gemini'}
                  </button>
                </div>
              </>
            )}

            {!loadingRequest && error && !authenticated && authorization && (
              <p className="rounded-lg bg-red-500/5 p-3 text-sm text-red-600" role="alert">{error}</p>
            )}
          </div>
        </section>
        <a href="/login" className="mx-auto mt-5 inline-flex items-center gap-2 text-sm text-muted transition hover:text-foreground">
          <ArrowLeft size={16} /> Voltar ao CifraWealth
        </a>
      </div>
    </main>
  );
}

export default McpAuthorizePage;
