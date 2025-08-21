defmodule TaiwanMountianMap.Application do
  # See https://hexdocs.pm/elixir/Application.html
  # for more information on OTP Applications
  @moduledoc false

  use Application

  @impl true
  def start(_type, _args) do
    children = [
      TaiwanMountianMapWeb.Telemetry,
      TaiwanMountianMap.Repo,
      {DNSCluster,
       query: Application.get_env(:taiwan_mountian_map, :dns_cluster_query) || :ignore},
      {Phoenix.PubSub, name: TaiwanMountianMap.PubSub},
      # Start a worker by calling: TaiwanMountianMap.Worker.start_link(arg)
      # {TaiwanMountianMap.Worker, arg},
      # Start to serve requests, typically the last entry
      TaiwanMountianMapWeb.Endpoint
    ]

    # See https://hexdocs.pm/elixir/Supervisor.html
    # for other strategies and supported options
    opts = [strategy: :one_for_one, name: TaiwanMountianMap.Supervisor]
    Supervisor.start_link(children, opts)
  end

  # Tell Phoenix to update the endpoint configuration
  # whenever the application is updated.
  @impl true
  def config_change(changed, _new, removed) do
    TaiwanMountianMapWeb.Endpoint.config_change(changed, removed)
    :ok
  end
end
