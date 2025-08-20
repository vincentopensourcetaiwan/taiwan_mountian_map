defmodule TaiwanMountianMapWeb.PageController do
  use TaiwanMountianMapWeb, :controller

  def home(conn, _params) do
    render(conn, :home)
  end
end
