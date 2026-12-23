# Stack Overflow Question 76053546 — Answers

- Question ID: 76053546
- Question title: Flex child overflowing parent IN TABLE
- Question URL: https://stackoverflow.com/questions/76053546/flex-child-overflowing-parent-in-table
- Question author: antoni
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76053915
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76053546/flex-child-overflowing-parent-in-table/76053915#76053915
- Question author: antoni

### Answer Markdown

I know it's a pretty clumsy solution, but it was my first thought. For now, I'll leave it here, it serves its purpose. I'm still thinking about how to solve it more elegantly without modifying the HTML code.

In relation to the relative position, the absolutely positioned element can be aligned to its parent instead of the entire page.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    .wrapper {
      margin: auto;
      max-width: 600px;
      background-color: #fef;
    }

    table {
      width: 100%;
    }

    /* added for scroll --------------- */
    tfoot td {
      position: relative;
    }
    /* -------------------------------- */

    .pagination {
      /* added for scroll ------------- */
      position: absolute;
      width: 100%;
      overflow: auto;
      /* ------------------------------ */
      
      /* added for padding ------------ */
      padding: 8px;
      box-sizing: border-box;
      /* ------------------------------ */
      
      display: flex;
      background-color: #efe;
    }

<!-- language: lang-html -->


    <div class="wrapper">
      <table>
        <thead>
          <tr> 
            <th>first name</th>
            <th>last name</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>aa</td>
            <td>aa</td>
          </tr>
          <tr>
            <td>bb</td>
            <td>bb</td>
          </tr>
          <tr>
            <td>cc</td>
            <td>cc</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td colspan="2">
              <div class="pagination">
                <button>1</button>
                <button>2</button>
                <button>3</button>
                <button>4</button>
                <button>5</button>
                <button>6</button>
                <button>7</button>
                <button>8</button>
                <button>9</button>
                <button>10</button>
                <button>11</button>
                <button>12</button>
                <button>13</button>
                <button>14</button>
                <button>15</button>
                <button>16</button>
                <button>17</button>
                <button>18</button>
                <button>19</button>
                <button>20</button>
                <button>21</button>
                <button>22</button>
                <button>23</button>
                <button>24</button>
                <button>25</button>
                <button>26</button>
                <button>27</button>
                <button>28</button>
                <button>29</button>
                <button>30</button>
                <button>31</button>
                <button>32</button>
                <button>33</button>
                <button>34</button>
                <button>35</button>
                <button>36</button>
                <button>37</button>
                <button>38</button>
                <button>39</button>
                <button>40</button>
                <button>41</button>
                <button>42</button>
                <button>43</button>
                <button>44</button>
                <button>45</button>
                <button>46</button>
                <button>47</button>
                <button>48</button>
                <button>49</button>
                <button>50</button>
                <button>51</button>
                <button>52</button>
                <button>53</button>
                <button>54</button>
                <button>55</button>
                <button>56</button>
                <button>57</button>
                <button>58</button>
                <button>59</button>
                <button>60</button>
                <button>61</button>
                <button>62</button>
                <button>63</button>
                <button>64</button>
                <button>65</button>
                <button>66</button>
                <button>67</button>
                <button>68</button>
                <button>69</button>
                <button>70</button>
                <button>71</button>
                <button>72</button>
                <button>73</button>
                <button>74</button>
                <button>75</button>
                <button>76</button>
                <button>77</button>
                <button>78</button>
                <button>79</button>
                <button>80</button>
                <button>81</button>
                <button>82</button>
                <button>83</button>
                <button>84</button>
                <button>85</button>
                <button>86</button>
                <button>87</button>
                <button>88</button>
                <button>89</button>
                <button>90</button>
                <button>91</button>
                <button>92</button>
                <button>93</button>
                <button>94</button>
                <button>95</button>
                <button>96</button>
                <button>97</button>
                <button>98</button>
                <button>99</button>
                <button>100</button>
              </div>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>

<!-- end snippet -->
