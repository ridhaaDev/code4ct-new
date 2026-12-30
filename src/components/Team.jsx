import SectionHeading from "./SectionHeading.jsx";

const people = [
  {
    img: "images/person1.jpg",
    name: "Emma Dicks",
    role: "Founder and Director",
    bio: "Emma is passionate about providing high quality education that enables young people to bring innovative ideas to life and play an active role in South Africa's economy.",
  },
  {
    img: "images/person2.jpg",
    name: "Andrea Petersen",
    role: "Operations Lead",
    bio: "Andrea thrives on seeing key players in the Code4CT ecosystem discover how they can make the greatest impact. When she is not co-ordinating the Code4CT family she can be found enjoying the diverse cuisine and great outdoors that Cape Town has to offer.",
  },
  {
    img: "images/person3.jpg",
    name: "Tegan Crous",
    role: "Program Lead",
    bio: "Tegan heads up the high school program. She is spurred on by a heart for people and seeing them pursue their potential in a safe, fun and nurturing environment.",
  },
  {
    img: "images/person4.jpg",
    name: "Tracy-Anne Sikenjana",
    role: "Leadership Program Coordinator",
    bio: "Tracy joined in 2015 and matriculated from Rustenburg Girls' High in 2016. She interned with Code4CT to give back to an organisation that had a large impact on her personal growth and development.",
  },
];

export default function Team() {
  return (
    <section id="meet-our-team" className="p-4 lg:px-[200px] lg:py-[100px]">
      <SectionHeading title="Meet our team" />

      <p className="p-2">
        Code4CT is a diverse company made up of strong-minded individuals. Our
        core team consists of:
      </p>

      {/* 4 People */}
      <div className="flex flex-wrap xl:grid xl:grid-cols-2 gap-4">
        {people.map((person) => (
          <div key={person.name} className="flex flex-col lg:flex-row lg:gap-4">
            <img src={person.img} alt={person.name} className="max-w-[250px] rounded-lg" />
            <div className="max-w-[200px]">
              <h2 className="text-xl font-bold">{person.name}</h2>
              <p className="italic">{person.role}</p>
              <p>{person.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
