import asyncio
import httpx

async def main():
    url = "https://translate.googleapis.com/translate_a/single"
    params = {
        "client": "gtx",
        "sl": "en",
        "tl": "hi",
        "dt": "t",
        "q": "The court ruled in favor of the petitioner."
    }
    
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    }
    
    async with httpx.AsyncClient(timeout=10.0) as client:
        try:
            r = await client.get(url, params=params)
            print("Without user-agent:")
            print("Status:", r.status_code)
            print("Body:", r.text[:200])
        except Exception as e:
            print("Failed without user agent:", e)
            
        try:
            r = await client.get(url, params=params, headers=headers)
            print("\nWith user-agent:")
            print("Status:", r.status_code)
            print("Body:", r.text[:200])
        except Exception as e:
            print("Failed with user agent:", e)

if __name__ == '__main__':
    asyncio.run(main())
