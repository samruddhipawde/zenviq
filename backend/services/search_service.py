import requests
from bs4 import BeautifulSoup
from urllib.parse import quote


def search_web(query: str, max_results: int = 5):
    """
    Zenviq web search service.

    Searches DuckDuckGo and returns:
    - title
    - url
    - snippet
    """

    try:
        query = query.strip()

        if not query:
            return []

        url = (
            "https://html.duckduckgo.com/html/?q="
            + quote(query)
        )

        headers = {
            "User-Agent": (
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                "AppleWebKit/537.36 (KHTML, like Gecko) "
                "Chrome/151.0.0.0 Safari/537.36"
            ),
            "Accept": "text/html",
            "Accept-Language": "en-US,en;q=0.9",
        }

        response = requests.get(
            url,
            headers=headers,
            timeout=15,
            allow_redirects=True
        )

        print("SEARCH STATUS:", response.status_code)
        print("SEARCH URL:", response.url)

        response.raise_for_status()

        soup = BeautifulSoup(
            response.text,
            "html.parser"
        )

        results = []

        # -----------------------------------------------------
        # Find result links
        # -----------------------------------------------------

        links = soup.select("a.result__a")

        print("SEARCH LINKS FOUND:", len(links))

        for link_element in links:

            if len(results) >= max_results:
                break

            title = link_element.get_text(
                " ",
                strip=True
            )

            href = link_element.get("href")

            if not title or not href:
                continue

            # -------------------------------------------------
            # Find parent result container
            # -------------------------------------------------

            result_container = link_element.find_parent(
                "div",
                class_="result"
            )

            snippet = ""

            if result_container:

                snippet_element = result_container.select_one(
                    ".result__snippet"
                )

                if snippet_element:

                    snippet = snippet_element.get_text(
                        " ",
                        strip=True
                    )

            results.append(
                {
                    "title": title,
                    "url": href,
                    "snippet": snippet
                }
            )

        print(
            f"SEARCH RESULTS: {len(results)}"
        )

        return results

    except requests.RequestException as error:

        print(
            "SEARCH REQUEST ERROR:",
            error
        )

        return []

    except Exception as error:

        print(
            "SEARCH ERROR:",
            error
        )

        return []