<script setup>
import afterHours from "./assets/after-hours.png";
import concreteLines from "./assets/concrete-lines.png";
import ridgeRun from "./assets/ridge-run.png";

const stories = [
  {
    id: "after-hours",
    category: "Running",
    title: "Clock out. Lace up.",
    image: afterHours,
    alt: "Four adult friends running together on a track under evening floodlights",
    intro:
      "One message in the group chat turns a long workday into a lap worth showing up for.",
    paragraphs: [
      "At 6:42, the message lands: track tonight? Maya is still on the bus. Eli has a bag of groceries at his feet. Neither has been thinking about running. By seven, four friends are standing at the gate, comparing the days they have just had.",
      "They begin in the outside lane. The first lap is mostly conversation, with a pause to retie a shoe. On the second, the group settles into pairs. The stadium lights come on before anyone remembers to check a watch.",
      "Maya had suggested a single lap. By the fourth, she is the one pointing toward the next bend. They finish together, collect their bags, and make a loose plan for Thursday. On the bus home, the group chat already has a new name: Outside Lane.",
    ],
  },
  {
    id: "concrete-lines",
    category: "Skateboarding",
    title: "One ledge. A whole afternoon.",
    image: concreteLines,
    alt: "An adult skateboarder wearing a helmet practices on a low concrete ledge while friends watch",
    intro:
      "For Jules and her crew, the best part of a session happens between attempts.",
    paragraphs: [
      "Jules has been staring at the same low ledge for twenty minutes. She rolls toward it, slows down, and steps off. Her friends have found a patch of shade beside the bowl. They watch each attempt, then go back to arguing over the afternoon playlist.",
      "She moves her starting point a little closer. This time the approach feels steady, but the landing gets away from her. Someone rolls the board back. Someone else offers to film. Jules asks them to wait until she has tried it once more.",
      "The next run carries her all the way through. She rolls past the camera with both arms still out, laughing before she turns around. When they finally watch the clip, half of the landing is out of frame. They keep it anyway. There is enough daylight left for another try.",
    ],
  },
  {
    id: "ridge-run",
    category: "Mountain biking",
    title: "Take the long way home.",
    image: ridgeRun,
    alt: "Two helmeted adult mountain bikers riding a broad dirt trail through sunlit mountain foothills",
    intro:
      "A weekend ride, a familiar fork in the trail, and a little more daylight to spend.",
    paragraphs: [
      "The shortcut is on the left. Nia knows it well: ten minutes downhill, then the parking lot. To the right, the trail follows the ridge before looping back through the trees. She checks the light, looks at Sam, and turns right.",
      "They ride the climb slowly. At the top, Sam stops to tighten a strap while Nia watches the shadows move across the valley. From here they can see the road they drove in on, a thin line between the hills. Neither reaches for a phone.",
      "The descent brings them back into the trees, tires humming over packed dirt. They reach the car dusty and hungry, with time to spare before sunset. On the drive out, Sam points up at the ridge. The next weekend is still open.",
    ],
  },
];
</script>

<template>
  <section id="stories" class="stories" aria-labelledby="stories-title">
    <p class="label"><i aria-hidden="true"></i> FUEL STORIES</p>
    <div class="stories-heading">
      <h2 id="stories-title">Out there. In your element.</h2>
      <p>
        Fictional stories of everyday momentum. All images are AI-generated.
      </p>
    </div>
    <div class="story-grid">
      <details
        v-for="story in stories"
        :id="story.id"
        :key="story.id"
        class="story-card"
      >
        <summary>
          <img
            :src="story.image"
            :alt="story.alt"
            width="1536"
            height="1024"
            loading="lazy"
          />
          <div class="story-card-copy">
            <p class="label">{{ story.category }} · Fiction</p>
            <h3>{{ story.title }}</h3>
            <p>{{ story.intro }}</p>
            <span class="story-read"
              ><span class="read-open">Read story</span
              ><span class="read-close">Close story</span>
              <span aria-hidden="true">↗</span></span
            >
          </div>
        </summary>
        <div class="story-body">
          <p v-for="paragraph in story.paragraphs" :key="paragraph">
            {{ paragraph }}
          </p>
        </div>
      </details>
    </div>
  </section>
</template>
