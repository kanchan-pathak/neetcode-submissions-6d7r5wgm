class Solution:
    def findItinerary(self, tickets: List[List[str]]) -> List[str]:
        adj_list=defaultdict(list)
        res=[]
        for u,v in tickets:
            adj_list[u].append(v)
        for u in adj_list:
            adj_list[u].sort(reverse=True)
        def dfs(curr):
            while adj_list[curr]:
                nextCity=adj_list[curr].pop()
                dfs(nextCity)
            res.append(curr)
        dfs("JFK")
        return res[::-1]