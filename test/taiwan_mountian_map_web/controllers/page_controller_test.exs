defmodule TaiwanMountianMapWeb.PageControllerTest do
  use TaiwanMountianMapWeb.ConnCase

  test "GET /", %{conn: conn} do
    conn = get(conn, ~p"/")
    assert html_response(conn, 200) =~ "Taiwan Mountain Topographic Map"
  end
end
