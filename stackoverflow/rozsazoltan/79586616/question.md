# Stack Overflow Question 79586616

- Question ID: 79586616
- Title: Pagination UI is broken
- URL: https://stackoverflow.com/questions/79586616/pagination-ui-is-broken
- Question author: ramedju
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm trying to create a pagination in my Laravel project with Tailwind CSS.
What happens is the UI of the pagination seems to be broken like this[![pagination UI][1]][1]

The design for this is I got tabs and they should have separate pagination each. I've been working on this in few hours now but failed to resolve the issue.

Here's my code in **schedule.blade.php** for my tabs.


    <div class="my-6">
        <input type="hidden" id="activeTab" value="current">
        <!-- Tabs -->
        <div class="flex border-b border-gray-300 dark:border-gray-600">
            <button class="tab-btn" id="pendingTab">
                Pending
            </button>
            <button class="tab-btn" id="previousTab">
                Previous
            </button>
        </div>

        <!-- Tab Content -->
        <div class="mt-7">
            <div id="pendingContent" class="tab-content">
                <div id="pendingClientList">
                    @include('auth.schedule.client-list', [
                        'clients' => $clients,
                        'clientListKey' => 'current',
                    ])
                </div>
            </div>
            <div id="previousContent" class="tab-content hidden">
                <div id="previousClientList">
                    @include('auth.schedule.client-list', [
                        'clients' => $clients,
                        'clientListKey' => 'previous',
                        'showCancel' => false,
                        'emptyMessage' => 'previous'
                    ])
                </div>
            </div>
        </div>
    </div>

    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script>
    document.addEventListener("DOMContentLoaded", function () {
            // Tabs functionality in Schedule page
            const tabs = document.querySelectorAll(".tab-btn");
            const contents = document.querySelectorAll(".tab-content");

            const toggleTab = (activeTab, activeContent) => {
                tabs.forEach((tab) =>
                    tab.classList.remove("bg-gray-200", "dark:bg-gray-700")
                );
                contents.forEach((content) => content.classList.add("hidden"));

                activeTab.classList.add("bg-gray-200", "dark:bg-gray-700");
                activeContent.classList.remove("hidden");
            };

            tabs.forEach((tab) => {
                tab.addEventListener("click", () => {
                    const target =
                        tab.id === "pendingTab" ? "pendingContent" : "previousContent";
                    toggleTab(tab, document.getElementById(target));
                });
            });

            // Set active tab based on URL
            const urlParams = new URLSearchParams(window.location.search);
            const activeTabParam = urlParams.get("tab") || "current";

            const tabMap = {
                current: {
                    tabBtn: document.getElementById("pendingTab"),
                    tabContent: document.getElementById("pendingContent"),
                },
                previous: {
                    tabBtn: document.getElementById("previousTab"),
                    tabContent: document.getElementById("previousContent"),
                },
            };

            toggleTab(tabMap[activeTabParam].tabBtn, tabMap[activeTabParam].tabContent);

        });

and my **client-list.blade.php**

    <ul class="space-y-2">
        @forelse ($clients[$clientListKey] as $client)
            <li class="bg-gray-100 transition duration-300 ease-in-out">
                <div class="relative flex items-center justify-between w-full gap-2">
                    <div class="flex flex-col sm:flex-row sm:items-center">
                        <div>{{ $client->name }}</div>
                        <div class="sm:absolute sm:left-1/2 sm:transform">
                            {{ \Carbon\Carbon::parse($client->schedule)->format('d-M-Y h:i A') }}
                        </div>
                    </div>
                </div>
            </li>

        @empty
            <li class="text-gray-500 dark:text-gray-400 text-center mt-4 bg-gray-100 dark:bg-gray-700 p-4 rounded-lg shadow-md">
                You don't have any {{ $emptyMessage }} clients yet.
            </li>
        @endforelse
    </ul>
    <div class="mt-4">
        {{ $clients[$clientListKey]
            ->appends(request()->except("{$clientListKey}_page"))
            ->appends([
                "{$clientListKey}_page" => $clients[$clientListKey]->currentPage(),
                'tab' => $clientListKey,
            ])
            ->links() }}
    </div>

I'm also not sure if the controller is contributing any issue here.



  [1]: https://i.sstatic.net/Bfo5VFzu.png
