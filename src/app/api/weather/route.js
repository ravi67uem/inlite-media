const sources = {
  airport: {
    url: 'https://aviationweather.gov/api/data/metar?ids=VEGY&format=json',
    revalidate: 300,
    userAgent: 'InliteMedia/1.0 (hello@inlitemedia.in)',
  },
  city: {
    url: 'https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=24.7969&lon=85.0002',
    revalidate: 900,
    userAgent: 'InliteMedia/1.0 (hello@inlitemedia.in)',
  },
};

export async function GET(request) {
  const source = new URL(request.url).searchParams.get('source');
  const provider = sources[source];

  if (!provider) {
    return Response.json({ error: 'Unknown weather source.' }, { status: 400 });
  }

  try {
    const response = await fetch(provider.url, {
      headers: {
        Accept: 'application/json',
        'User-Agent': provider.userAgent,
      },
      next: { revalidate: provider.revalidate },
      signal: AbortSignal.timeout(9000),
    });

    if (!response.ok) {
      console.error(`Weather provider ${source} returned ${response.status}.`);
      return Response.json({ error: 'Weather provider request failed.' }, { status: 502 });
    }

    return Response.json(await response.json(), {
      headers: {
        'Cache-Control': `public, s-maxage=${provider.revalidate}, stale-while-revalidate=60`,
      },
    });
  } catch (error) {
    console.error(`Weather provider ${source} request failed.`, error);
    return Response.json({ error: 'Weather data is temporarily unavailable.' }, { status: 502 });
  }
}
