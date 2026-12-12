import React from "react";
import { Composition } from "remotion";
import { PhotoTune } from "./PhotoTune";
import { GuestCardFront, GuestCardBack, GuestCardFrontA5, GuestCardBackA5, NotepadCoverA5, NotepadBackA5, LiveProgrammeWide } from "./GuestCard";
import { StandeeTitle, StandeeTitleNavy, StandeeProgramme, StandeeProgrammeNavy, StandeeGateNavy, StandeePhotoTitleNavy, StandeePhotoNbnNavy, StandeeRoadNavy, StandeeWelcomeNavy, StandeeWelcomeNbnNavy, StandeePhotoPairTitleNavy, StandeeDirectionLeftNavy, STANDEE_W, STANDEE_H } from "./Standee";
import { GuidingLights, OgImage, TOTAL_FRAMES, FPS } from "./GuidingLights";
import { InvocationWide, INVOCATION_FRAMES } from './InvocationWide';
import { TeachersStory } from "./TeachersStory";
import { Felicitation, FelicitationCream, FelicitationOriginal, FelicitationOriginalCream } from "./Felicitation";
import { Programme, ProgrammeCream, ProgrammeSpeakers, ProgrammeSpeakersCream } from "./Programme";
import { Budget } from "./Budget";
import { Speakers, SpeakersCream, SpeakersLargeCream, SpeakersChosenCream, SpeakersInvitedCream } from "./Speakers";
import { InviteCongratsCream, InviteHonouredCream, InviteGuestCream } from "./Invitation";
import { GroupPortrait, GroupSchool, FormHeader } from "./GroupPicture";
import { KeychainBack, KeychainFront } from "./Badges";
import { HonoureeCard, HonoureeCR, HonoureeCRGuides, HonoureeCRPrint, HonoureeID, HonoureeLight, HonoureeSky, HostBadge, HostButton } from "./Badges";
import { MementoPrincipal, MementoGuest, Certificate, CertificateSky, CertificateMeadow, CertificatePlain, CertificateSkyBackground, Medallion, CertificateRefined } from "./Mementos";

export const Root: React.FC = () => (
  <>
    <Composition id="MementoPrincipal" component={MementoPrincipal} durationInFrames={1} fps={FPS} width={900} height={1572} />
    <Composition id="HonoureeCard" component={HonoureeCard} durationInFrames={1} fps={FPS} width={600} height={900} />
    <Composition id="HonoureeID" component={HonoureeID} durationInFrames={1} fps={FPS} width={600} height={900} />
    <Composition id="HonoureeSky" component={HonoureeSky} durationInFrames={1} fps={FPS} width={600} height={900} />
    <Composition id="HonoureeLight" component={HonoureeLight} durationInFrames={1} fps={FPS} width={600} height={900} />
    <Composition id="HonoureeCR" component={HonoureeCR} durationInFrames={1} fps={FPS} width={550} height={870} />
    <Composition id="HonoureeCRGuides" component={HonoureeCRGuides} durationInFrames={1} fps={FPS} width={550} height={870} />
    <Composition id="HonoureeCRPrint" component={HonoureeCRPrint} durationInFrames={1} fps={FPS} width={730} height={1050} />
    <Composition id="KeychainFront" component={KeychainFront} durationInFrames={1} fps={FPS} width={600} height={600} />
    <Composition id="KeychainBack" component={KeychainBack} durationInFrames={1} fps={FPS} width={600} height={600} />
    <Composition id="HostButton" component={HostButton} durationInFrames={1} fps={FPS} width={700} height={700} />
    <Composition id="HostBadge" component={HostBadge} durationInFrames={1} fps={FPS} width={600} height={600} />
    <Composition id="MementoGuest" component={MementoGuest} durationInFrames={1} fps={FPS} width={1260} height={1530} />
    <Composition id="MementoPrincipalUV" component={MementoPrincipal} durationInFrames={1} fps={FPS} width={900} height={1572} defaultProps={{ uv: true, name: "Fr Dr Salvin Augustine SJ", title: "Principal", school: "Loyola School", place: "Sreekariyam" }} />
    <Composition id="MementoGuestUV" component={MementoGuest} durationInFrames={1} fps={FPS} width={1260} height={1530} defaultProps={{ uv: true }} />
    <Composition id="Certificate" component={Certificate} durationInFrames={1} fps={FPS} width={1754} height={1240} />
    <Composition id="CertificatePlain" component={CertificatePlain} durationInFrames={1} fps={FPS} width={1754} height={1240} />
    <Composition id="CertificateSky" component={CertificateSky} durationInFrames={1} fps={FPS} width={1754} height={1240} />
    <Composition id="CertificateMeadow" component={CertificateMeadow} durationInFrames={1} fps={FPS} width={1754} height={1240} />
    <Composition id="CertificateRefined" component={CertificateRefined} durationInFrames={1} fps={FPS} width={1754} height={1240} />
    <Composition id="CertificateSkyBackground" component={CertificateSkyBackground} durationInFrames={1} fps={FPS} width={1754} height={1240} />
    <Composition id="Medallion" component={Medallion} durationInFrames={1} fps={FPS} width={300} height={300} />
    <Composition id="GroupPortrait" component={GroupPortrait} durationInFrames={1} fps={FPS} width={1080} height={1080} />
    <Composition id="GroupSchool" component={GroupSchool} durationInFrames={1} fps={FPS} width={1080} height={1080} />
    <Composition id="FormHeader" component={FormHeader} durationInFrames={1} fps={FPS} width={1600} height={400} />
    <Composition id="Budget" component={Budget} durationInFrames={1} fps={FPS} width={1080} height={1310} />
    <Composition id="Programme" component={Programme} durationInFrames={1} fps={FPS} width={1080} height={1750} />
    <Composition id="ProgrammeCream" component={ProgrammeCream} durationInFrames={1} fps={FPS} width={1080} height={1750} />
    <Composition id="ProgrammeSpeakers" component={ProgrammeSpeakers} durationInFrames={1} fps={FPS} width={1080} height={2110} />
    <Composition id="ProgrammeSpeakersCream" component={ProgrammeSpeakersCream} durationInFrames={1} fps={FPS} width={1080} height={2110} />
    <Composition id="Speakers" component={Speakers} durationInFrames={1} fps={FPS} width={1080} height={2060} />
    <Composition id="SpeakersCream" component={SpeakersCream} durationInFrames={1} fps={FPS} width={1080} height={2060} />
    <Composition id="SpeakersLargeCream" component={SpeakersLargeCream} durationInFrames={1} fps={FPS} width={1080} height={2600} />
    <Composition id="SpeakersChosenCream" component={SpeakersChosenCream} durationInFrames={1} fps={FPS} width={1080} height={2600} />
    <Composition id="SpeakersInvitedCream" component={SpeakersInvitedCream} durationInFrames={1} fps={FPS} width={1080} height={2600} />
    <Composition id="InviteCongratsCream" component={InviteCongratsCream} durationInFrames={1} fps={FPS} width={1080} height={1880} />
    <Composition id="InviteHonouredCream" component={InviteHonouredCream} durationInFrames={1} fps={FPS} width={1080} height={2000} />
    <Composition id="InviteGuestCream" component={InviteGuestCream} durationInFrames={1} fps={FPS} width={1080} height={1905} defaultProps={{ name: "Col Sidharth Karanbir Gurung" }} />
    <Composition id="FelicitationOriginal"component={FelicitationOriginal} durationInFrames={1} fps={FPS} width={1080} height={1620} />
    <Composition id="FelicitationOriginalCream" component={FelicitationOriginalCream} durationInFrames={1} fps={FPS} width={1080} height={1620} />
    <Composition
      id="FelicitationCream"
      component={FelicitationCream}
      durationInFrames={1}
      fps={FPS}
      width={1080}
      height={1620}
    />
    <Composition
      id="Felicitation"
      component={Felicitation}
      durationInFrames={1}
      fps={FPS}
      width={1080}
      height={1620}
    />
    <Composition
      id="TeachersStory"
      component={TeachersStory}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition id="InvocationWide" component={InvocationWide} durationInFrames={INVOCATION_FRAMES} fps={FPS} width={1920} height={1080} />
    <Composition
      id="GuidingLights"
      component={GuidingLights}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="OgImage"
      component={OgImage}
      durationInFrames={1}
      fps={FPS}
      width={1200}
      height={630}
    />
    {/* Two-sided DL card for a guest; Dr Vasuki: --props='{"name":"Dr K Vasuki IAS","title":"Guest of Honour","role":["to speak in the Panel Discussion","and join in felicitating the principals"],"mine":"panel"}' */}
    <Composition id="GuestCardFront" component={GuestCardFront} durationInFrames={1} fps={FPS} width={1080} height={2291} defaultProps={{ name: "Dr B Ashok IAS", title: "Chief Guest", role: ["to deliver the Keynote Address", "and present the felicitations to the principals"], mine: "keynote" as const }} />
    <Composition id="GuestCardBack" component={GuestCardBack} durationInFrames={1} fps={FPS} width={1080} height={2291} defaultProps={{ name: "Dr B Ashok IAS", title: "Chief Guest", role: ["to deliver the Keynote Address", "and present the felicitations to the principals"], mine: "keynote" as const }} />
    {/* A5 two-sided card (2026-11-16). Defaults = Col Vohra; teachers and Dr Vasuki via --props (see build.md) */}
    <Composition id="GuestCardFrontA5" component={GuestCardFrontA5} durationInFrames={1} fps={FPS} width={1080} height={1533} defaultProps={{ name: "Col Abhishek Vohra", verb: "to grace", title: "Special Guest", role: ["Principal, Sainik School Kazhakootam", "and Patron, SSKZM OBA,", "joining the Chief Guest in felicitating the principals"], mine: "felicitation" as const }} />
    <Composition id="GuestCardBackA5" component={GuestCardBackA5} durationInFrames={1} fps={FPS} width={1080} height={1533} defaultProps={{ name: "Col Abhishek Vohra", verb: "to grace", title: "Special Guest", role: ["Principal, Sainik School Kazhakootam", "and Patron, SSKZM OBA,", "joining the Chief Guest in felicitating the principals"], mine: "felicitation" as const }} />
    <Composition id="NotepadCoverA5" component={NotepadCoverA5} durationInFrames={1} fps={FPS} width={1080} height={1533} defaultProps={{ bleed: false }} />
    <Composition id="NotepadCoverA5Print" component={NotepadCoverA5} durationInFrames={1} fps={FPS} width={1124} height={1577} defaultProps={{ bleed: true }} />
    <Composition id="NotepadCoverA5Navy" component={NotepadCoverA5} durationInFrames={1} fps={FPS} width={1080} height={1533} defaultProps={{ bleed: false, navy: true }} />
    <Composition id="NotepadCoverA5NavyPrint" component={NotepadCoverA5} durationInFrames={1} fps={FPS} width={1124} height={1577} defaultProps={{ bleed: true, navy: true }} />
    <Composition id="NotepadBackA5Navy" component={NotepadBackA5} durationInFrames={1} fps={FPS} width={1080} height={1533} defaultProps={{ bleed: false, navy: true }} />
    <Composition id="NotepadBackA5NavyPrint" component={NotepadBackA5} durationInFrames={1} fps={FPS} width={1124} height={1577} defaultProps={{ bleed: true, navy: true }} />
    <Composition id="NotepadBackA5Ivory" component={NotepadBackA5} durationInFrames={1} fps={FPS} width={1080} height={1533} defaultProps={{ bleed: false, navy: false }} />
    <Composition id="NotepadBackA5IvoryPrint" component={NotepadBackA5} durationInFrames={1} fps={FPS} width={1124} height={1577} defaultProps={{ bleed: true, navy: false }} />
    <Composition id="LiveProgrammeWide" component={LiveProgrammeWide} durationInFrames={1} fps={FPS} width={1920} height={1080} />
    <Composition id="StandeeTitle" component={StandeeTitle} durationInFrames={1} fps={FPS} width={STANDEE_W} height={STANDEE_H} />
    <Composition id="StandeeTitleNavy" component={StandeeTitleNavy} durationInFrames={1} fps={FPS} width={STANDEE_W} height={STANDEE_H} />
    <Composition id="StandeeProgramme" component={StandeeProgramme} durationInFrames={1} fps={FPS} width={STANDEE_W} height={STANDEE_H} />
    <Composition id="StandeeProgrammeNavy" component={StandeeProgrammeNavy} durationInFrames={1} fps={FPS} width={STANDEE_W} height={STANDEE_H} />
    <Composition id="StandeeGateNavy" component={StandeeGateNavy} durationInFrames={1} fps={FPS} width={STANDEE_W} height={STANDEE_H} />
    <Composition id="StandeePhotoTitleNavy" component={StandeePhotoTitleNavy} durationInFrames={1} fps={FPS} width={STANDEE_W} height={STANDEE_H} />
    <Composition id="StandeePhotoNbnNavy" component={StandeePhotoNbnNavy} durationInFrames={1} fps={FPS} width={STANDEE_W} height={STANDEE_H} />
    <Composition id="StandeeRoadNavy" component={StandeeRoadNavy} durationInFrames={1} fps={FPS} width={STANDEE_W} height={STANDEE_H} />
    <Composition id="StandeeDirectionLeftNavy" component={StandeeDirectionLeftNavy} durationInFrames={1} fps={FPS} width={STANDEE_W} height={STANDEE_H} />
    <Composition id="StandeeWelcomeNavy" component={StandeeWelcomeNavy} durationInFrames={1} fps={FPS} width={STANDEE_W} height={STANDEE_H} />
    <Composition id="StandeeWelcomeNbnNavy" component={StandeeWelcomeNbnNavy} durationInFrames={1} fps={FPS} width={STANDEE_W} height={STANDEE_H} />
    <Composition id="StandeePhotoPairTitleNavy" component={StandeePhotoPairTitleNavy} durationInFrames={1} fps={FPS} width={STANDEE_W} height={STANDEE_H} />
    <Composition id="PhotoTune" component={PhotoTune} durationInFrames={1} fps={FPS} width={480} height={480} defaultProps={{ photo: "jancy-src.jpg" }} />
  </>
);
