from django.http import JsonResponse
import requests
import json


def lookup(request):
    data = json.loads(request.body)
    fqid = data.get("fqid")

    if not fqid:
        return JsonResponse({"error": "missing fqid"}, status=400)
    if not "://" in fqid:
        return JsonResponse({"error": "bad url"}, status=400)

    split_str = fqid.split("://");
    if len(split_str) != 2:
        return;

    response = requests.get(fqid);

    if response.status_code == 200:
        return JsonResponse({"redirect": f"{fqid}"}, status=200)

    else:
        return JsonResponse({"errror": f"bad url"}, status=404)
